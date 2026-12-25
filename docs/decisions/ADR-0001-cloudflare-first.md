# ADR-0001: Cloudflare-first edge, DNS, and media strategy

- **Status:** Proposed; requires validation.
- **Date:** 2026-12-24

## Context

Nexyrium owns `nexyrium.in` and prefers to use Cloudflare where it provides reliable value and sensible early-stage economics.

## Decision proposal

Use Cloudflare for DNS, CDN/edge security, TLS, selected application hosting where runtime compatibility is proven, and R2 for media storage. Consider Workers/Queues/Hyperdrive based on the selected backend and workload.

Keep PostgreSQL as the authoritative relational database, hosted by a managed provider unless a strong operational reason suggests otherwise. Cloudflare Hyperdrive may connect Worker workloads to PostgreSQL.

## Why not put everything into Cloudflare by default?

The platform's most important risks are data integrity, tenant isolation, publishing reliability, background-job correctness, and developer productivity. A service should be selected based on workload fit and operational evidence, not vendor consolidation alone.

## Alternatives

- All application workloads on Cloudflare.
- Cloudflare for DNS/CDN/R2, with a Node-compatible host for NestJS and managed PostgreSQL.
- Vercel or another managed Next.js host for the web app.

## Validation required

- Next.js feature and package compatibility proof.
- NestJS Node API compatibility proof.
- Database connectivity, migrations, pooling, and backup/restore proof.
- Background-job retries and idempotency proof.
- Preview/staging/prod deployment proof.
- Cost estimate using expected traffic, storage, media operations, and queue volume.

## Consequences

Cloudflare remains the preferred edge/DNS/storage platform, but no database, backend, or hosting decision is final until the spikes pass and an ADR is approved.
