import app from './app.js';
import { closeDatabase } from './prisma/db.js';

function getPort(): number {
  const configuredPort = process.env['PORT'];
  if (configuredPort === undefined) return 3000;

  const port = Number(configuredPort);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('PORT must be an integer from 1 to 65535');
  }
  return port;
}

const port = getPort();

const server = app.listen(port, () => {
  process.stdout.write(`${JSON.stringify({ level: 'info', event: 'server_started', port })}\n`);
});

server.on('error', () => {
  process.stderr.write(`${JSON.stringify({ level: 'error', event: 'server_start_failed' })}\n`);
  process.exitCode = 1;
});

let isShuttingDown = false;

function shutDown(): void {
  if (isShuttingDown) return;
  isShuttingDown = true;
  process.stdout.write(`${JSON.stringify({ level: 'info', event: 'server_shutdown_started' })}\n`);

  server.close(() => {
    void closeDatabase().catch(() => {
      process.stderr.write(`${JSON.stringify({ level: 'error', event: 'database_shutdown_failed' })}\n`);
      process.exitCode = 1;
    });
  });
}

process.on('SIGINT', shutDown);
process.on('SIGTERM', shutDown);
