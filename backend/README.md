# Nexyrium Social API

Isolated Express 5 and TypeScript modular-monolith backend using Prisma ORM 8 and PostgreSQL. The current implemented scope is the API foundation and browser session authentication; organization membership and product domains are gated on unresolved decisions below.

## Prerequisites

- Node.js 20 or newer and npm
- PostgreSQL 15 or newer
- A local database named `nexyrium_social_dev` and a PostgreSQL role with access to it

## Install and configure

From this directory:

```sh
npm install
cp .env.example .env
```

Set `DATABASE_URL` in `.env` to a connection string for your local role and `nexyrium_social_dev`. The `.env` file is ignored by Git. The server defaults to port `3000`; set `PORT` to override it.

## Development and checks

```sh
npm run dev
npm run typecheck
npm run build
```

## Contract and migration workflow

The source contract is `src/prisma/contract.prisma`. After changing it, emit the generated contract files, plan a migration, inspect the generated migration, then apply and verify it:

```sh
npm run contract:emit
npm run migration:plan -- --name init_organization
npm run migration:show -- migrations/app/<migration-directory>
npm run db:migrate
npm run db:verify
```

`migration:plan` writes an offline migration from the contract. Review that migration before `db:migrate` applies it to the configured database. `db:verify` checks the database against the contract. Do not point these commands at a shared or production database.

## Production build and start

```sh
npm run build
npm start
```

The server handles `SIGINT` and `SIGTERM` by stopping HTTP acceptance and closing the shared Prisma database client.

## Health endpoints

`GET /api/v1/health` checks that the API process is responding and does not connect to PostgreSQL:

```json
{
  "status": "ok",
  "service": "nexyrium-social-api"
}
```

`GET /api/v1/health/ready` runs a lightweight PostgreSQL query. It returns `200` with `{"status":"ready","database":"connected"}` when the database responds, or `503` with `{"status":"unavailable","database":"unavailable"}` otherwise. Connection details and internal errors are not returned.

## Authentication

Authentication uses the `User` and `AuthSession` models in the Prisma 8 contract. Emails are trimmed and lowercased before lookup and are unique in PostgreSQL. A user stores only an Argon2id password hash. Hashing uses the OWASP minimum configuration of 19 MiB memory, two iterations, and parallelism one. Passwords are not trimmed or silently shortened; login rejects values over 1024 UTF-8 bytes and does not require arbitrary character classes. There is no public user-provisioning endpoint: registration, invitation, recovery, verification, OAuth, memberships, and roles remain out of scope.

Login creates an opaque 256-bit random session token. The raw value is sent only as an HttpOnly cookie; PostgreSQL stores its SHA-256 digest. The cookie is host-only (no `Domain`), `SameSite=Lax`, `Path=/`, and `Secure` when `NODE_ENV=production`. The server checks the digest, revocation state, expiry, and user for each authenticated request. Logout revokes the current database session and clears the cookie. The default absolute session lifetime is 24 hours, configurable with `AUTH_SESSION_LIFETIME_HOURS`; this is provisional and needs product/security review.

`FRONTEND_ORIGINS` is a comma-separated list of exact HTTP(S) origins, without paths or trailing slashes. Local development defaults to `http://localhost:5173`; production must configure its exact frontend origin(s). Credentialed CORS responses are returned only for allowlisted origins, and login/logout require an allowlisted `Origin`. Express does not trust proxy headers. Helmet supplies security headers. Login is limited to 10 attempts per 15 minutes by default (`AUTH_LOGIN_RATE_LIMIT` changes the per-process request count).

Browser requests must include credentials. Production frontend and API origins need to be same-site for the required `SameSite=Lax` cookie to be sent; confirm that against the eventual deployment domains.

### Endpoints

- `POST /api/v1/auth/login` — accepts `{ "email": "person@example.com", "password": "..." }`. A successful response is `200` with only `{ "user": { "id": "...", "email": "..." } }` and sets the session cookie. Invalid credentials return `401` with the generic message `Invalid email or password.`
- `GET /api/v1/auth/me` — returns the same public user shape for an active session, otherwise `401`.
- `POST /api/v1/auth/logout` — revokes the presented session when present, clears the cookie, and returns `200` with `{ "status": "ok" }`.

### Local authentication tests

Tests use Node’s built-in test runner and create isolated fixture users. They refuse to run unless `TEST_DATABASE_URL` names `nexyrium_social_test`. Create that database locally, then apply the additive migrations to it and run the tests:

```sh
createdb nexyrium_social_test
TEST_DATABASE_URL="postgresql://user:password@127.0.0.1:5432/nexyrium_social_test?schema=public"
DATABASE_URL="$TEST_DATABASE_URL" npm run db:migrate
TEST_DATABASE_URL="$TEST_DATABASE_URL" npm test
```

Use your own local PostgreSQL role in the URL. Tests delete only their generated fixture users from this isolated test database; their sessions are removed by the user foreign-key cascade. Never set `TEST_DATABASE_URL` to the development or a shared database.

The built-in rate limiter uses process memory, so its counters do not coordinate across multiple server instances. A distributed limiter and operational account lifecycle policy remain future decisions.

## Backend module status and decision gate

Modules 0–2 are implemented: the Express foundation, PostgreSQL/Prisma contract and migrations, and authentication. Modules 3–15 are **not implemented**. They depend on the product/architecture decisions below; adding tables or routes before those decisions would bake unapproved ownership, access, approval, or evidence rules into the database. Product validation is still pending. This status does not approve Phase 01 or any ADR.

| Modules | Current blocker | Proposed default for review (not approved) |
|---|---|---|
| 3 Tenancy | Workspace cardinality, cross-workspace client sharing, multi-organization membership, and initial-owner provisioning are unresolved. | Organization is the tenant root; users may join multiple organizations; clients are organization-owned and explicitly assigned to workspaces. Keep `User` global. Provision the first owner through a controlled bootstrap/invitation, not public signup. Alternatives: workspace-owned clients (simpler access model, harder client sharing) or provider-owned first-user lifecycle (less local identity code, more lock-in). |
| 4 Roles and permissions | Role composition and agency-manager mapping are unresolved; PRD account-manager `M*` approval authority conflicts with the role/UX proposal. | Composable organization/workspace/client-scoped capabilities, deny by default. Account Manager coordinates review but does not decide for the client absent explicit policy. Alternatives: fixed role templates (easier to reason about, less adaptable) or custom roles (flexible, larger policy/audit surface); separate delegated client approval (more convenience, higher impersonation risk). |
| 5–6 Client and brand | Requires tenant scope and client/workspace ownership; client field visibility is unresolved. | Organization-owned client with explicit workspace/resource grants; internal brand fields stay private and client-shareable fields are explicit. Alternative: workspace-owned client (simpler isolation, complicates shared operations and cross-workspace reuse). |
| 7 Media/assets | Production storage provider, access model, retention, file limits, and malware scanning are unresolved. | Keep binary storage behind a narrow adapter; local filesystem only for development and private object storage in production after provider approval, with database metadata and ownership checks. Directly coupling to R2/S3 may ship sooner but creates provider lock-in. Neither provider is selected. |
| 8 Content | Depends on scoped client/assets, exact variant/version granularity, and platform capability rules. | Parent content plus destination variants; immutable version snapshots; each material edit creates a version. Treat format capabilities as unsupported until verified. Separate content roots can match platform-specific workflows but fragment shared history. |
| 9–10 Delivery and tasks | Delivery-plan amendment/completion semantics, timezone, workspace ownership, assignments, and role grants are open. | Distinguish promised deliverable instances from content/tasks; derive totals from source records and keep completion explicit. Propose completion only after the configured required workflow outcome, recorded separately from approval and handoff. Alternatives: count approval, handoff, or verified publication as completion (simpler counts but each changes the meaning and can misstate delivery). Versioned plan amendments preserve history but add modeling complexity over fixed monthly quantities. |
| 11 Reviews/approvals | Named client identity vs scoped links, policy defaults, multiple approvers, self-review, revision-round definition, and external WhatsApp evidence are unresolved. | Decisions are append-only and bind to an exact immutable version. Propose client approval mandatory whenever a client review request is issued, with bypass only through a separately granted, audited policy. Count each client request-changes decision as a revision round, separately from internal review. External evidence records reviewer, channel, decision time, and evidence; it is not a portal decision and does not automatically authorize publishing. Named users improve attribution but add account friction; scoped links reduce friction but increase forwarding/identity risk. |
| 12 Publishing | P1 providers are unverified; handoff evidence and delivery-completion policy are open. | Keep manual handoff, manually supplied publication evidence, and provider-confirmed publication separate. An unknown result requires reconciliation before retry. A handoff records transfer of package responsibility, not deliverable completion or publication. Conflating handoff with completion is easier to count but makes delivery reports misleading. |
| 13–14 Analytics/reporting | Provider metrics and client report sharing depend on account access, tenant rules, source definitions, retention, and export policy. | Store source-specific observations with metric definition, reporting period, and collection time; never conflate platform metrics or sum post reach into unique account reach. Delivery summaries derive from source records; unavailable metrics stay unavailable. Alternative: postpone provider metric ingestion and expose delivery reports only. |
| 15 Notifications | Recipient access, reminder rules, delivery channels, and provider are unresolved. | Persist notification intent/state with an outbox; report `queued`/`failed` separately from provider delivery. Select an email/WhatsApp provider only after owner approval. Alternative: in-app records only. |
| 16 Audit/privacy | Audit retention, deletion, legal hold, privacy rights, and support access are unresolved. | Append-only events for consequential actions with redacted metadata; support access denied by default and granted just-in-time with audit. Set entity-specific retention/deletion rules before production data. Alternatives: separate immutable audit store or database append-only table with restricted roles. |
| Production auth | ADR-0004 remains proposed and recommends evaluating a vetted identity provider; this repository implements the explicitly requested local Argon2id/password and session flow. | Preserve an application session boundary so a future provider can be evaluated without changing domain authorization. Compare MFA, account recovery, client identity, tenant fit, privacy, cost, lock-in, and outage behavior before production approval. Alternatives: managed provider or a framework with established identity support. |
| RLS and database access | Provider, pool mode, and Prisma transaction semantics are not approved. | Keep explicit server-side tenant checks and tenant-consistent foreign keys mandatory; evaluate PostgreSQL RLS as defense in depth after the connection model is selected. Alternative: application-only authorization with stronger negative tests. |
| Environments/backups | Hosting/provider, data residency, retention, recovery targets, monitoring, and deployment topology are unresolved. | Isolate local/test/preview/staging/production credentials and data. Before production, select a database provider with automated backups/PITR, agree RPO/RTO, and run a restore drill. Alternatives depend on provider capabilities. No provider or deployment is selected here. |

These proposals explain trade-offs for a future product-owner decision; they are not requirements or approvals. Keep `docs/PRD.md` authoritative. Resolve tenancy and identity first, then permission composition, then client/brand and asset ownership, then delivery/content, then review/approval, then publishing/analytics/reporting/notifications. External market validation and Nexyrium’s internal workflow audit remain separate and pending.

## Security and production-readiness review

### Module 16 — implemented baseline and known limits

- Authentication uses Argon2id, opaque hashed session tokens, expiry/revocation checks, and HTTP-only cookies. Exact origins, browser `Origin` checks, Helmet headers, bounded JSON parsing, safe error responses, and login rate limiting are present.
- Errors returned by auth routes and the final Express error handler do not contain database messages, stack traces, credentials, or request bodies. Startup/shutdown logs are structured and contain no user input or secrets.
- The login limiter is process-local memory. It is suitable only for a single-process development setup; choose and test a shared limiter store before multi-instance operation. Do not trust proxy headers merely to obtain client IPs; explicitly configure known proxy hops only after deployment topology is approved.
- AuditEvent storage and login/security event retention are not implemented because the audit model’s ownership and retention policy are unresolved. Tenant isolation is not implemented because membership and role policies are not resolved. No security review here establishes production readiness.
- Full npm audit has one high-severity finding in the Prisma CLI’s transitive development-only `tar` dependency. Runtime-only audit is clean. `npm audit fix` did not update the dependency; no incompatible override was forced.

### Module 17 — readiness status

- **Present:** `/api/v1/health`, database-backed `/api/v1/health/ready`, graceful SIGINT/SIGTERM shutdown, PostgreSQL contract verification scripts, environment checks for database URL, port, origins, session lifetime, and login rate limit, strict TypeScript checks, production build, and isolated integration tests.
- **Still required before customer production data:** approved deployment topology and secrets management; backup/PITR and restore runbook with agreed recovery targets; monitoring/error-reporting provider and alert ownership; distributed rate limiter if multiple instances; formal threat model, privacy review, incident-response process, retention/deletion policy, and tenant/permission tests after those modules exist.
- No deployment, production credentials, provider connections, or customer data are configured.

## Repository walkthrough

```text
backend/
  src/
    app.ts                 Express middleware, CORS, health and auth route mounting
    server.ts              Port validation, HTTP startup and graceful shutdown
    auth/
      auth.config.ts       Auth origins, session lifetime, rate-limit settings
      auth.cookies.ts      Strict session-cookie extraction
      auth.middleware.ts   Session lookup and request identity
      auth.routes.ts       Login, current-user and logout HTTP handlers
      auth.security.ts     Argon2id, secure token generation and token digest
      auth.service.ts      Email normalization and session lifecycle operations
    prisma/
      contract.prisma      Prisma 8 source contract
      contract.json        Generated contract consumed at runtime
      contract.d.ts        Generated query types
      db.ts                One shared Prisma 8 client and readiness query
  test/auth.test.ts        Integration tests with isolated fixture users
  migrations/              Immutable generated migration history and snapshots
  prisma.config.ts         Prisma 8 CLI configuration
  package.json             Scripts and dependency manifest
  tsconfig*.json           Strict application and test TypeScript settings
```

Request flow: `server.ts` starts `app.ts`; `app.ts` applies security headers, exact-origin credentialed CORS, JSON limits, routes, and safe error handling. Auth routes validate input and Origin, then call the auth service. The service normalizes email, verifies or creates a session, and stores only the token digest. Protected handlers use middleware to hash the cookie token, reject revoked/expired sessions, load the user, and attach only `{ id, email }` as request identity. No authorization roles or tenant context are inferred from that identity.

Database relationships: `Organization` is currently independent; `User` is a global identity and has many `AuthSession` rows; each session belongs to one user and is deleted with that user. There are no organizations, memberships, clients, brands, assets, content, approvals, publishing jobs, analytics, reports, notifications, or audit records yet.

Run application checks with `npm run typecheck`, `npm run test:typecheck`, `TEST_DATABASE_URL=… npm test`, and `npm run build`. Database-changing commands must point only at an explicitly selected local database and follow the inspect-before-apply workflow above.
