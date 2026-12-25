import assert from 'node:assert/strict';
import { createServer, type Server } from 'node:http';
import { randomUUID } from 'node:crypto';
import { after, test } from 'node:test';

const testDatabaseUrl = process.env['TEST_DATABASE_URL'];
if (!testDatabaseUrl) throw new Error('TEST_DATABASE_URL must point to an isolated test database');
if (new URL(testDatabaseUrl).pathname !== '/nexyrium_social_test') {
  throw new Error('Tests are restricted to the nexyrium_social_test database');
}
process.env['DATABASE_URL'] = testDatabaseUrl;
process.env['NODE_ENV'] = 'production';
process.env['FRONTEND_ORIGINS'] = 'http://localhost:5173';

const [{ default: app }, prisma, security] = await Promise.all([
  import('../src/app.js'),
  import('../src/prisma/db.js'),
  import('../src/auth/auth.security.js'),
]);

const db = prisma.db;
const server: Server = createServer(app);
await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve));
const address = server.address();
if (!address || typeof address === 'string') throw new Error('Test server did not bind a TCP address');
const baseUrl = `http://127.0.0.1:${address.port}`;
const allowedOrigin = 'http://localhost:5173';
const userIds: string[] = [];

async function createUser(password: string, email = `auth-${randomUUID()}@example.com`) {
  const user = await db.orm.public.User.create({
    email: email.trim().toLowerCase(),
    passwordHash: await security.hashPassword(password),
  });
  userIds.push(user.id);
  return user;
}

async function login(email: string, password: string, origin = allowedOrigin): Promise<Response> {
  return fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { Origin: origin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
}

after(async () => {
  for (const id of userIds) {
    await db.orm.public.User.where({ id }).deleteFirst();
  }
  await new Promise<void>((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
  await db.close();
});

test('valid login normalizes email, creates only a token hash, and returns a safe user', async () => {
  const email = ` AUTH-${randomUUID()}@EXAMPLE.COM `;
  const normalizedEmail = email.trim().toLowerCase();
  const password = 'correct horse battery staple';
  const seededUser = await createUser(password, email);
  const storedUser = await db.orm.public.User.where({ id: seededUser.id }).first();
  assert.ok(storedUser);
  assert.ok(storedUser.passwordHash.startsWith('$argon2id$v=19$m=19456,t=2,p=1$'));
  assert.notEqual(storedUser.passwordHash, password);

  const response = await login(email, password);
  assert.equal(response.status, 200);
  const body = (await response.json()) as { user: { id: string; email: string } };
  assert.deepEqual(Object.keys(body.user).sort(), ['email', 'id']);
  assert.equal(body.user.email, normalizedEmail);
  assert.equal(JSON.stringify(body).includes('passwordHash'), false);

  const setCookie = response.headers.get('set-cookie');
  assert.ok(setCookie);
  assert.match(setCookie, /HttpOnly/i);
  assert.match(setCookie, /SameSite=Lax/i);
  assert.match(setCookie, /Path=\//i);
  assert.match(setCookie, /Secure/i);
  assert.doesNotMatch(setCookie, /Domain=/i);
  const rawToken = setCookie.split(';', 1)[0]?.split('=', 2)[1];
  assert.ok(rawToken && /^[A-Za-z0-9_-]{43}$/.test(rawToken));

  const storedSession = await db.orm.public.AuthSession.where({
    tokenHash: security.hashSessionToken(rawToken),
  }).first();
  assert.ok(storedSession);
  assert.notEqual(storedSession.tokenHash, rawToken);
  assert.equal(storedSession.userId, body.user.id);
  const remainingLifetime = storedSession.expiresAt.getTime() - Date.now();
  assert.ok(remainingLifetime > 23 * 60 * 60 * 1000);
  assert.ok(remainingLifetime <= 24 * 60 * 60 * 1000);
  assert.equal(JSON.stringify(body).includes(rawToken), false);
  assert.equal(await db.orm.public.AuthSession.where({ tokenHash: rawToken }).first(), null);

  const meResponse = await fetch(`${baseUrl}/api/v1/auth/me`, {
    headers: { Cookie: setCookie.split(';', 1)[0] ?? '' },
  });
  assert.equal(meResponse.status, 200);
  const meBody = (await meResponse.json()) as { user: { id: string; email: string } };
  assert.deepEqual(meBody, { user: body.user });
  assert.equal(JSON.stringify(meBody).includes('passwordHash'), false);
});

test('unknown email and incorrect password return the same generic login error', async () => {
  const email = `known-${randomUUID()}@example.com`;
  await createUser('right password', email);

  const wrongPassword = await login(email, 'wrong password');
  const unknownEmail = await login(`unknown-${randomUUID()}@example.com`, 'wrong password');
  assert.equal(wrongPassword.status, 401);
  assert.equal(unknownEmail.status, 401);
  assert.deepEqual(await wrongPassword.json(), { message: 'Invalid email or password.' });
  assert.deepEqual(await unknownEmail.json(), { message: 'Invalid email or password.' });
  assert.equal(wrongPassword.headers.get('set-cookie'), null);
  assert.equal(unknownEmail.headers.get('set-cookie'), null);
});

test('malformed login input is rejected without creating a session', async () => {
  const invalidInput = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { Origin: allowedOrigin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'not-an-email', password: 'x'.repeat(1025) }),
  });
  assert.equal(invalidInput.status, 400);

  const malformedJson = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { Origin: allowedOrigin, 'Content-Type': 'application/json' },
    body: '{',
  });
  assert.equal(malformedJson.status, 400);
  assert.deepEqual(await malformedJson.json(), { message: 'Invalid request body.' });

  const oversizedJson = await fetch(`${baseUrl}/api/v1/auth/login`, {
    method: 'POST',
    headers: { Origin: allowedOrigin, 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'test@example.com', password: 'x'.repeat(17 * 1024) }),
  });
  assert.equal(oversizedJson.status, 413);
  assert.deepEqual(await oversizedJson.json(), { message: 'Request body is too large.' });
});

test('current user rejects missing, expired, and revoked sessions', async () => {
  const missing = await fetch(`${baseUrl}/api/v1/auth/me`);
  assert.equal(missing.status, 401);

  const user = await createUser('unused fixture password');
  const expiredToken = security.createSessionToken();
  await db.orm.public.AuthSession.create({
    userId: user.id,
    tokenHash: security.hashSessionToken(expiredToken),
    expiresAt: new Date(Date.now() - 1000),
  });

  const revokedToken = security.createSessionToken();
  await db.orm.public.AuthSession.create({
    userId: user.id,
    tokenHash: security.hashSessionToken(revokedToken),
    expiresAt: new Date(Date.now() + 60_000),
    revokedAt: new Date(),
  });

  for (const token of [expiredToken, revokedToken]) {
    const response = await fetch(`${baseUrl}/api/v1/auth/me`, {
      headers: { Cookie: `nexyrium_session=${token}` },
    });
    assert.equal(response.status, 401);
  }
});

test('logout revokes the current session and clears the cookie', async () => {
  const email = `logout-${randomUUID()}@example.com`;
  const user = await createUser('logout password', email);
  const loginResponse = await login(email, 'logout password');
  const cookie = loginResponse.headers.get('set-cookie')?.split(';', 1)[0];
  assert.ok(cookie);
  const token = cookie.split('=', 2)[1];
  assert.ok(token);

  const logoutResponse = await fetch(`${baseUrl}/api/v1/auth/logout`, {
    method: 'POST',
    headers: { Origin: allowedOrigin, Cookie: cookie },
  });
  assert.equal(logoutResponse.status, 200);
  assert.deepEqual(await logoutResponse.json(), { status: 'ok' });
  const clearCookie = logoutResponse.headers.get('set-cookie');
  assert.ok(clearCookie);
  assert.match(clearCookie, /Max-Age=0|Expires=/i);
  assert.match(clearCookie, /HttpOnly/i);
  assert.match(clearCookie, /SameSite=Lax/i);
  assert.match(clearCookie, /Secure/i);

  const session = await db.orm.public.AuthSession.where({
    tokenHash: security.hashSessionToken(token),
  }).first();
  assert.ok(session?.revokedAt);

  const meResponse = await fetch(`${baseUrl}/api/v1/auth/me`, { headers: { Cookie: cookie } });
  assert.equal(meResponse.status, 401);
  assert.ok(user.id);
});

test('authentication state changes reject unapproved origins', async () => {
  const response = await login(`origin-${randomUUID()}@example.com`, 'any password', 'https://unapproved.example');
  assert.equal(response.status, 403);
  assert.deepEqual(await response.json(), { message: 'Origin is not allowed.' });
});

test('login rate limiting returns 429 after the configured attempt limit', async () => {
  const user = await createUser('rate limit password');
  const responses: number[] = [];
  for (let attempt = 0; attempt < 12; attempt += 1) {
    const response = await login(user.email, 'incorrect rate limit password');
    responses.push(response.status);
    if (response.status === 429) break;
  }
  assert.ok(responses.includes(429));
  assert.equal(responses.at(-1), 429);
});
