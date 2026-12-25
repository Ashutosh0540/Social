# Technical architecture

**Status:** Modular monolith approved as the working architectural approach. Runtime, hosting, vendors, and detailed boundaries remain proposed and require ADR approval and a technical spike.

## Architectural principles

- Start with a modular monolith, not microservices.
- Keep domain modules independently understandable with explicit interfaces.
- Use a shared, authoritative relational data model.
- Enforce tenant and workspace authorization server-side.
- Model asynchronous publishing and notifications as durable jobs/events.
- Treat external integrations as unreliable dependencies.
- Make operations observable and auditable.
- Keep provider-specific logic inside connector adapters.

## Proposed application structure

- `apps/web` — Next.js web frontend.
- `apps/api` — NestJS API, if its runtime/hosting choice is validated.
- `apps/worker` — background job consumers; may share the API codebase initially.
- `packages/ui` — shared UI components/tokens.
- `packages/shared` — shared validation/types where safe.
- `packages/database` — Prisma schema/client and migration tooling.
- `packages/config` — shared lint/TypeScript/tooling configuration.
- `infra/cloudflare` — Wrangler and Cloudflare deployment configuration.

A pnpm workspace is proposed. Add Turborepo only if task orchestration/build caching provides real value; it is not mandatory on day one.

The product requirements baseline is the draft in [`PRD.md`](PRD.md); customer validation and product-owner approval remain open. Conceptual tenant ownership is in [`DOMAIN_MODEL.md`](DOMAIN_MODEL.md). Do not infer that the proposed packages or services already exist.

The proposed P0 release records a manual handoff and manually supplied publication evidence; it does not require a provider publishing connector. Durable connector scheduling/retry workers are P1 and remain conditional on customer demand and provider verification.

## Proposed services

- Web: Next.js.
- API: NestJS modular monolith, subject to Node/runtime compatibility and deployment testing.
- Database: managed PostgreSQL as the system of record.
- ORM: Prisma, after confirming runtime/driver compatibility.
- Queue: choose one primary queue model. Use Cloudflare Queues for Worker-native jobs, or managed Redis + BullMQ for a Node/NestJS worker. Do not operate both without a clear use case.
- Object storage: Cloudflare R2 for media objects; store metadata and access control in PostgreSQL.
- Email: transactional email provider (evaluate Resend, Postmark, or SES); Cloudflare Email Routing is not a substitute for a transactional email service.
- Observability: structured logs, error tracking, traces, uptime checks, and alerts.

Runtime, PostgreSQL access, authentication, queue, media, tenancy, and environment proposals are recorded separately in ADR-0002 through ADR-0008. None is final until approved. Keep a single logical domain model and avoid splitting deployables without a validated runtime or operations need.

## Database decision

PostgreSQL is the proposed authoritative database because the domain has relational data, transactional workflows, constraints, reporting, and tenant ownership. Cloudflare D1 is SQLite-based and may be suitable for smaller edge use cases, but is not the default source of truth for this product without a deliberate evaluation. Cloudflare Hyperdrive can connect Workers to supported external PostgreSQL/MySQL providers.

## Deployment decision

Do not choose a Next.js hosting adapter solely because it is free. Evaluate required Next.js features, package compatibility, build output, runtime limits, observability, and rollback. Cloudflare currently documents vinext as its recommended route for new Next.js applications on Workers; treat this as a technology spike before committing. Static Next.js export on Pages is suitable only if the app can operate within static-export limitations.

## Scaling approach

1. Modular monolith and one PostgreSQL cluster initially.
2. Background workers for slow/retryable operations.
3. Add caching and read models only when measurements justify them.
4. Extract a service only when independent scaling, reliability, or team ownership requires it.
