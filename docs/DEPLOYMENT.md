# Deployment strategy

**Status:** Proposed Cloudflare-first strategy; confirm after runtime spike.

## Cloudflare can provide

- DNS and domain routing.
- CDN, TLS/SSL, WAF and edge security features.
- Static hosting through Pages.
- Worker runtime for compatible application/server code.
- R2 object storage for media.
- Queues for asynchronous message processing.
- Hyperdrive to connect Workers to external PostgreSQL/MySQL databases.
- Turnstile for bot protection.

## Important distinctions

- Cloudflare DNS is not the same as domain registration.
- Cloudflare Pages static export is not equivalent to full Next.js server hosting.
- Cloudflare D1 is SQLite-based; PostgreSQL is the proposed primary relational database.
- R2 storage/operations may incur charges even when egress is free.
- A Cloudflare Free plan is suitable for learning/prototypes within its limits, not a guarantee that a complete production SaaS has zero cost.
- Cloudflare Email Routing should not be treated as a transactional email sending provider.

## Next.js hosting decision

Run a spike comparing:
1. Static Next.js export on Pages, if the frontend can be static and call a separate API.
2. Next.js on Workers using the currently recommended Cloudflare path (vinext), testing actual dependencies and required framework features.
3. A conventional Next.js host if compatibility or developer productivity makes it the safer choice.

Do not select a framework adapter until a proof-of-deployment verifies routing, assets, authentication approach, server behavior (if needed), image handling, preview deployment, logging, and rollback.

## Backend hosting decision

The proposed NestJS API must be tested against its chosen runtime. Cloudflare Workers offers a subset of Node.js APIs; npm dependency compatibility must be verified. If critical dependencies need unsupported Node APIs, host the NestJS API on a Node-compatible platform and keep Cloudflare for DNS, edge, storage, and selected workers.

## Deployment gates

- CI green.
- Staging end-to-end tests green.
- Database migration reviewed and rollback/forward plan documented.
- Backup verified.
- Environment variables reviewed.
- Provider credentials are environment-specific.
- Monitoring and alerts active.
- Release notes and rollback procedure ready.
- Human approval before production deployment.
