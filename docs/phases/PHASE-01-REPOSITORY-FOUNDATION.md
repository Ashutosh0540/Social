# Phase 01 — Repository and engineering foundation

**Status:** Blocked pending Phase 00 customer validation and product-owner approval.  
**Plan status:** Proposed; execute only after Phase 00 exit.  
**Source requirements:** TEN-001–005, NFR-SEC-001–003, NFR-REL-001–002, NFR-OBS-001, NFR-MAINT-001; all product P0 scope confirmed in approved PRD.

## 1. Objective and user problem

Create a reproducible, tenant-safe development and release foundation so the team can implement the approved first workflow without exposing one organization’s data to another or relying on unrepeatable local setup.

## 2. Scope

- Decide package layout, package manager, runtime and hosting direction using ADRs and a bounded proof.
- Scaffold TypeScript applications/packages only after decisions are approved.
- Establish lint, format, typecheck, unit/integration test, and build CI gates.
- Establish PostgreSQL schema/migration tooling and local synthetic-data setup.
- Implement identity/session integration and organization/workspace authorization foundations only to the approved P0 requirements.
- Establish audit-event and background-work foundations needed by the selected first workflow.
- Define local, preview, staging, and production configuration boundaries; no production setup actions.
- Write setup, migration, backup/restore, logging, and release runbooks.

## 3. Non-goals

- Building the complete product workflow, provider publishing, analytics, billing, AI, or agency finance.
- Creating paid services, changing DNS, deploying, or accessing production customer data.
- Choosing vendors or permissions not approved by the owner.
- Implementing all integrations listed in `docs/INTEGRATIONS.md`.

## 4. Current repository findings

Repository contains documentation only; no app code, package manifest, database schema, migrations, CI, or deployment config. PRD v2.0 is a draft with customer validation outstanding. Historical PRD v1.0 is absent. ADR-0001–0008 are proposals; runtime, database provider, identity, queue, media, tenancy details, and environment topology are unresolved.

## 5. Proposed design and affected areas

Candidate structure from `docs/ARCHITECTURE.md`: `apps/web`, `apps/api`, `apps/worker` if needed, and focused shared packages for UI, shared contracts, database, and config. Keep the domain as a modular monolith. Final layout depends on the selected runtime and deployment spike.

Likely future areas: root workspace/tooling manifests; `apps/web`; `apps/api`; optional `apps/worker`; domain/shared packages; database schema/migrations; CI workflow; `.env.example`; local/staging/preview docs and runbooks. Exact paths and dependencies must be proposed in a subsequent implementation plan.

## 6. Data/API changes

No production API or final schema in this phase. Define an initial schema only for approved identity, organization, membership, workspace, role, and audit foundations. Use explicit tenant IDs and tenant-consistent relations; add migration tooling and synthetic fixtures. API contracts validate input and derive tenant scope from verified membership. See `TEN-*` and `DOMAIN_MODEL.md`.

## 7. Tenant authorization and security

- Implement server-side authorization and cross-tenant negative tests before tenant data features.
- Decide whether RLS is included; if so, prove transaction-local tenant context with the selected pool.
- Keep secrets out of source, client bundles, and logs; create safe environment examples only.
- Isolate preview/staging credentials and data from production.
- Establish secure invitation/session behavior, rate limits, audit access, and a support access model.
- Do not expose private media until the storage and signed-access design is approved.

## 8. Failure cases and rollback/migration approach

Test failed/partial migrations, migration rerun safety, database unavailable, pool exhaustion, stale membership, duplicate job delivery, and secrets misconfiguration. Use forward-compatible migrations with documented rollback or corrective-forward steps; never assume destructive schema rollback is safe. Backup/restore must be demonstrated before production data. Runtime and DB outage behavior must be visible and documented.

## 9. Acceptance criteria

- A new developer can set up locally from documented steps using synthetic data.
- CI runs the selected formatter, lint, typecheck, tests, and production build on a pull request.
- Tenant authorization tests demonstrate denial across org/workspace boundaries for covered paths.
- Migrations are reproducible from an empty local database and versioned in source.
- Preview/staging/prod have separate secrets and data; preview uses safe synthetic data.
- Logging is structured and redacted; errors/jobs can be correlated without secret leakage.
- Backup and restore procedure is tested in a non-production environment.
- Deployment/runtime spike records commands, results, limitations, cost assumptions, and rollback evidence.
- Setup, migration, security, and release documentation is reviewed.

## 10. Test plan and verification commands

Exact commands depend on the approved stack and are to be recorded in the implementation plan before code begins. At minimum: formatter check, linter, type checker, unit/integration tests, build, migration from empty DB, tenant-isolation tests, and restore drill. No commands are currently available because there is no implementation or package manifest.

## 11. Risks, dependencies, and unresolved questions

- Phase 00 buyer/use case and P0 boundary remain unvalidated.
- Runtime/vinext/NestJS hosting compatibility and PostgreSQL provider/ORM are unresolved.
- Auth provider, client identity, tenant/workspace semantics, and RLS are unresolved.
- Queue and media choices depend on runtime and provider demand.
- Email, observability, browser support, data retention, RPO/RTO, and cost ceilings are unresolved.
- Historical v1.0 PRD is not available in the repository.

## 12. Human approval gate

Do not start Phase 01 implementation until the owner approves Phase 00 exit, PRD v2.0 scope, runtime/database/auth/tenancy decisions needed for the foundation, and the detailed implementation plan. No deployment, DNS, paid-resource, or production-data action is included.
