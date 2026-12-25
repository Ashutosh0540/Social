import 'dotenv/config';
import postgres from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

function databaseUrlFromEnvironment(): string {
  const url = process.env['DATABASE_URL'];
  if (!url) throw new Error('DATABASE_URL is required');

  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    throw new Error('DATABASE_URL must be a valid PostgreSQL connection URL');
  }

  if (!['postgres:', 'postgresql:'].includes(parsed.protocol)) {
    throw new Error('DATABASE_URL must use the PostgreSQL protocol');
  }

  return url;
}

export const db = postgres({
  contract,
  url: databaseUrlFromEnvironment(),
});

const readinessQuery = db.raw.sql`SELECT 1 AS "ready"`
  .returnsRow({ ready: 'pg/int4@1' })
  .build();

export async function checkDatabase(): Promise<void> {
  await db.query(readinessQuery);
}

export async function closeDatabase(): Promise<void> {
  await db.close();
}
