# ADR-0008: Environments and release topology

- **Status:** Proposed; environment names are not DNS commitments.
- **Date:** 2026-12-24

## Proposal

Maintain local, preview, staging, and production as isolated environments. Each has separate database, storage namespace, secrets, OAuth apps where possible, and email/test destinations. Preview uses generated provider URLs and synthetic data. Promote the same reviewed artifact where tooling permits. Keep DNS proposals in `ENVIRONMENTS.md`; do not change records as part of this decision.

Production release requires green CI, reviewed migrations, verified backup/restore, environment/credential checks, monitoring, a rollback/forward plan, provider readiness, and human release approval.

## Alternatives

Per-PR ephemeral services; shared staging resources; separate application/database accounts; one provider versus mixed hosting. Avoid shared production secrets/data in preview.

## Consequences and validation

Isolation has cost and operational overhead. Decide environment count and provider topology based on hosting spike, team capacity, customer-data policy, and cost. Define release ownership and restore/recovery targets.

## Human decision

Approve hosting-specific environment topology and actual domains only after runtime choice; no DNS changes are authorized by this ADR.
