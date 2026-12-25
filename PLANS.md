# Execution plans

This file defines how larger engineering work is planned. It does not replace the product roadmap in `docs/ROADMAP.md`.

## When to create a phase plan

Create a separate plan for any feature or change that:
- Crosses multiple modules or services.
- Changes database schema or authorization.
- Adds a social provider/integration.
- Changes publishing, billing, or client approval behavior.
- Has deployment, migration, privacy, or security implications.
- Is expected to take more than a focused small task.

## Required plan format

Every plan in `harness/build/` or `docs/phases/` must contain:
1. Objective and user problem.
2. Source PRD requirement IDs.
3. Scope and explicit non-goals.
4. Current repository findings.
5. Proposed design and affected modules/files.
6. Data model/API changes.
7. Tenant authorization and security implications.
8. Failure cases and rollback/migration approach.
9. Acceptance criteria.
10. Test plan and exact verification commands.
11. Risks, dependencies, and unresolved questions.
12. Human approval gate.

## Execution rules

- Planning and implementation are separate steps.
- Codex inspects first and presents a bounded plan before significant edits.
- Implement one approved plan at a time; do not start the next phase automatically.
- Run verification after each meaningful implementation milestone.
- Update `docs/PROJECT_STATUS.md` and relevant documentation after completion.
- Commits, pushes, DNS changes, paid-resource creation, production-data changes, and deployments require explicit human approval.

## Current approved sequence

1. **Phase 00 — Product definition and requirements consolidation:** `docs/PRD.md` v2.0 has been reconciled with the customer-validation synthesis. P0 proposes a client-delivery control workflow ending in manual publishing handoff; P1 proposes selected connectors, scheduler/operations and provider metrics; P2 defers broader engagement and AI. These are product-owner proposals pending real customer validation and approval.
2. **Phase 00 internal design-partner audit:** audit Nexyrium’s current agency work using `docs/INTERNAL_DESIGN_PARTNER_AUDIT.md`. Current process, people, tools, problems, workarounds, time, and employee feedback remain unknown until observed or confirmed. Do not infer findings or savings.
3. **Phase 00 external validation:** separately recruit independent agencies, observe workflows, test the P0 prototype, and run a reversible pilot. Keep external evidence separate from internal findings and fictional profiles. Never report simulated prices, hours, savings, ratings, quotes, or profile counts as customer evidence.
4. **Phase 01 — Repository and engineering foundation:** remains blocked until internal audit, external validation, and Phase 00 scope are approved. Use `docs/phases/PHASE-01-REPOSITORY-FOUNDATION.md` after the owner approves its bounded implementation plan. ADRs for runtime, PostgreSQL provider, authentication, queue, media, tenancy, and environments remain proposed until individually decided.
5. **Phase 02 onward:** plan one approved phase at a time from validated requirements and provider evidence.

Backend work already present under `backend/` (foundation, Prisma 8 local database, requested local auth, and independent security/readiness groundwork) is bounded engineering work and does not change this product sequence, resolve Phase 00 evidence gaps, or approve Phase 01/any ADR. Modules 3–15 remain gated as documented in `backend/README.md`.
