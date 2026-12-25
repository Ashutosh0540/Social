# ADR-0003: PostgreSQL provider and access strategy

- **Status:** Proposed; provider unselected.
- **Date:** 2026-12-24

## Proposal

Use managed PostgreSQL as the authoritative relational store. Select a provider based on region, availability, backups/restore, point-in-time recovery, connection limits, security controls, migration workflow, support, and total cost. For Node hosting, use the provider’s supported pooled connection path. For Workers, evaluate Hyperdrive and the selected driver/ORM in the runtime spike. Do not select D1 as the primary system of record without a new ADR.

Prisma remains a candidate ORM, not a committed choice. Compare its migration workflow and transaction behavior with the chosen hosting path; avoid session-dependent patterns with transaction pooling.

## Alternatives

Managed PostgreSQL from a provider with direct/pooler access; PostgreSQL-compatible serverless service; self-managed PostgreSQL; Cloudflare D1.

## Consequences and validation

Provider choice determines regions, backups, pooling, observability, and deployment coupling. Demonstrate migrations, transaction isolation, pool exhaustion behavior, tenant context, backup/restore, and a representative query. Set RPO/RTO before launch.

## Human decision

Choose provider, region, ORM/driver, pooling mode, and backup tier after workload and residency validation.
