# ADR-0007: Tenant isolation and authorization

- **Status:** Proposed baseline; detailed policy approval required.
- **Date:** 2026-12-24

## Proposal

Use shared PostgreSQL tables with explicit `organization_id` on every tenant-owned row and `workspace_id` on workspace-owned rows. Enforce membership and role authorization in server-side domain/application services on every path. Add composite tenant-consistent foreign keys and unique constraints where practical. Tenant context is derived from verified membership, never trusted from request input. Background jobs must reload and validate scope.

Evaluate PostgreSQL Row-Level Security as defense in depth only after selecting the driver and pool. If used, set tenant context transaction-locally and test all pooled execution paths. RLS does not replace application-level authorization or safe export/search design.

## Alternatives

Shared schema with application enforcement; shared schema plus RLS; schema-per-tenant; database-per-tenant. Start with shared schema and explicit isolation unless customer/regulatory evidence demands stronger isolation.

## Consequences and validation

Shared tables simplify operations but make query mistakes high-impact. Require cross-tenant negative tests for APIs, search, exports, cache, media, and jobs. Define organization/workspace/client ownership and service/support access before schema freeze.

## Human decision

Approve tenancy boundaries, workspace sharing policy, RLS use, and support access after threat modeling.
