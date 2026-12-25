import express from 'express';
import helmet from 'helmet';
import { allowedFrontendOrigins } from './auth/auth.config.js';
import authRoutes from './auth/auth.routes.js';
import { checkDatabase } from './prisma/db.js';

const app = express();

app.disable('x-powered-by');
app.use(helmet({
  strictTransportSecurity: process.env['NODE_ENV'] === 'production' ? undefined : false,
}));
app.use((request, response, next) => {
  const origin = request.get('Origin');
  if (!origin || !allowedFrontendOrigins.has(origin)) {
    if (request.method === 'OPTIONS') response.sendStatus(403);
    else next();
    return;
  }

  response.setHeader('Access-Control-Allow-Origin', origin);
  response.setHeader('Access-Control-Allow-Credentials', 'true');
  response.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  response.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  response.vary('Origin');
  if (request.method === 'OPTIONS') response.sendStatus(204);
  else next();
});
app.use(express.json({ limit: '16kb' }));

app.get('/api/v1/health', (_request, response) => {
  response.status(200).json({
    status: 'ok',
    service: 'nexyrium-social-api',
  });
});

app.use('/api/v1/auth', authRoutes);

app.get('/api/v1/health/ready', async (_request, response) => {
  try {
    await checkDatabase();
    response.status(200).json({ status: 'ready', database: 'connected' });
  } catch {
    response.status(503).json({ status: 'unavailable', database: 'unavailable' });
  }
});

app.use((error: unknown, _request: express.Request, response: express.Response, next: express.NextFunction) => {
  if (error instanceof SyntaxError && 'status' in error && error.status === 400) {
    response.status(400).json({ message: 'Invalid request body.' });
    return;
  }

  if (typeof error === 'object' && error !== null && 'status' in error && error.status === 413) {
    response.status(413).json({ message: 'Request body is too large.' });
    return;
  }

  if (response.headersSent) {
    next(error);
    return;
  }

  process.stderr.write(`${JSON.stringify({ level: 'error', event: 'request_failed' })}\n`);
  response.status(500).json({ message: 'Internal server error.' });
});

export default app;
