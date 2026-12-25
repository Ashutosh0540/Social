import { createHash, randomBytes } from 'node:crypto';
import argon2, { type HashOptions } from 'argon2';

const argon2Options: HashOptions = {
  type: argon2.argon2id,
  memoryCost: 19 * 1024,
  timeCost: 2,
  parallelism: 1,
};

const dummyPasswordHash = argon2.hash(randomBytes(32).toString('hex'), argon2Options);

export function hashPassword(password: string): Promise<string> {
  return argon2.hash(password, argon2Options);
}

export async function verifyPassword(passwordHash: string, password: string): Promise<boolean> {
  try {
    return await argon2.verify(passwordHash, password);
  } catch {
    await verifyUnknownAccountPassword(password);
    return false;
  }
}

export async function verifyUnknownAccountPassword(password: string): Promise<void> {
  await argon2.verify(await dummyPasswordHash, password).catch(() => false);
}

export function createSessionToken(): string {
  return randomBytes(32).toString('base64url');
}

export function hashSessionToken(token: string): string {
  return createHash('sha256').update(token, 'utf8').digest('hex');
}
