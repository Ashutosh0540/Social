# Product and engineering roadmap

**Status:** Proposed; do not treat dates as commitments until capacity and dependencies are estimated.

## Phase 0 — Discovery and specification
- Competitor and integration research.
- Customer interviews and workflow observation.
- Prioritized problem statements.
- Approved PRD and acceptance criteria.

## Phase 1 — Repository and platform foundation
- Monorepo decision and scaffolding.
- CI checks and code quality gates.
- Authentication and organization model.
- Multi-tenant authorization foundations.
- PostgreSQL schema and migration workflow.
- Audit/event foundations.
- Local, preview, staging, and production environments.

## Phase 2 — Client and content operations
- Organization/workspace management.
- Client onboarding, briefs, and asset requests.
- Media library.
- Campaigns and deliverables.
- Content item and platform variants.
- Tasks and assignments.

## Phase 3 — Collaboration and approvals
- Comments and internal review.
- Client review portal.
- Version-specific approvals.
- Revision requests and revision history.
- Notifications and reminders.

## Phase 4 — Publishing foundation
- Social account connection lifecycle.
- Connector capability registry.
- Platform-specific validation.
- Scheduling and durable job processing.
- Idempotency, retry, failure, and reconciliation handling.
- Start with provider-approved destinations based on validated demand.

## Phase 5 — Analytics and engagement
- Metrics ingestion and normalization.
- Reports.
- Engagement inbox where APIs permit.
- Account health and integration monitoring.

## Phase 6 — Intelligence and agency operations
- Time tracking and retainer tracking.
- Workload and delivery intelligence.
- Client profitability.
- Brand-context AI.
- Governed automation.

## Phase 7 — Ecosystem and expansion
- Additional connectors and destinations.
- Workflow builder and partner ecosystem.
- Enterprise administration/security.
- Additional customer segment experiences.

## Release gate

A phase is complete only when its acceptance criteria, tests, security review, documentation, operational requirements, and rollback plan are satisfied. A feature marked implemented is not automatically production-ready.
