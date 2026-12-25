# Phase 00 — Product definition and requirements consolidation

**Status:** Requirements reconciled with proposed MVP decisions; real customer validation and product-owner approval remain open.  
**Updated:** 2026-12-24

## Objective

Validate the customer problem and first paid workflow, then approve a requirements baseline before implementation. The current PRD v2.0 draft provides an engineering-ready structure and proposed requirements, but it does not substitute for customer evidence.

## Completed documentation work

- Replaced the incomplete PRD placeholder with `docs/PRD.md` v2.0 draft, stable requirement IDs/priorities, user roles, journeys, acceptance criteria, edge cases, NFRs, state machines, and traceability.
- Expanded `docs/DOMAIN_MODEL.md` with conceptual relationships, tenant ownership, integrity rules, and open schema decisions.
- Expanded `docs/INTEGRATIONS.md` with candidate classifications, permissions to investigate, and verification status. No API capability is claimed as validated.
- Reconciled P0/P1/P2 scope with `docs/Nexyrium_Social_Customer_Validation_Synthesis_and_MVP_Decisions_v1.0 (2).md`: P0 focuses on delivery control through approved ready-to-publish content and manual handoff; provider publishing and broad analytics are deferred.
- Preserved an explicit evidence boundary: the synthesis contains fictional simulations and separate qualitative practitioner anecdotes, not real interviews, pilot results, or purchase commitments.
- Created `docs/INTERNAL_DESIGN_PARTNER_AUDIT.md` to audit Nexyrium’s own agency workflows as the first internal design partner. Every current-process and measurement field is pending until directly observed or confirmed.
- Prepared ADR-0002 through ADR-0008 for runtime, PostgreSQL, authentication, queue, media, tenancy, and environments. All remain proposed.
- Recorded the missing historical PRD v1.0 in `docs/archive/README.md`; no historical content was reconstructed.

## Still required for exit

1. Obtain/archive the original PRD v1.0 if it exists outside this repository.
2. Conduct the Nexyrium internal design-partner audit across all ten workflows in `docs/INTERNAL_DESIGN_PARTNER_AUDIT.md`; record direct observation, participant-reported information, estimates, and unknowns separately.
3. Conduct independent external agency interviews and workflow observations. Internal Nexyrium findings do not count toward external validation or establish market prevalence, switching intent, pricing, or willingness to pay.
4. Produce a dated competitor capability/pricing matrix from current official materials.
5. Use both internal and external evidence to select the buyer, first end-to-end paid use case, P0 boundary, and non-goals; preserve disagreements and segment differences.
6. Validate required destinations/account/content types with external customers; research official API constraints for selected P1 providers.
7. Resolve role, tenant/workspace, client portal, approval, privacy, retention, pricing/usage, and support questions.
8. Obtain explicit product-owner approval of PRD v2.0 and the decisions needed to start Phase 01.

## Exit criteria

- Target buyer and first paid use case selected and evidence recorded.
- Repeated pain points supported by interviews/observed workflows.
- Nexyrium internal audit completed or remaining unknowns explicitly recorded; internal findings kept separate from external evidence.
- Independent external agency evidence recorded; internal design-partner activity does not substitute for external validation.
- P0/P1 scope and non-goals approved.
- Requirement priorities and acceptance criteria approved.
- Major provider dependencies researched and labeled accurately.
- Relevant ADRs approved or explicitly deferred with an owner and trigger.
- Product owner approves Phase 00 output.

Until then, Phase 01 remains blocked. No application code, dependencies, database, or deployment were created as part of this documentation task.
