# Testing strategy

**Status:** Test stack to be finalized after repository scaffolding.

## Test layers

- Unit: domain functions, validators, state transitions, pricing/usage calculations.
- Integration: database repositories, transactions, queue adapters, connector adapters.
- API: authorization, validation, error contracts, idempotency.
- E2E: realistic user workflows in a browser.
- Security: cross-tenant access, role escalation, public-link leakage, upload access, token handling.
- Performance: key queries, calendar loading, search, upload flow, queue throughput.
- Provider contract/smoke tests: only against test accounts and documented APIs.

## Critical scenarios

1. User from organization A cannot read or mutate organization B records.
2. Workspace member cannot perform actions outside their role.
3. Approval decision is bound to the exact version approved.
4. Editing an approved version invalidates approval as defined in the PRD.
5. Duplicate job delivery does not publish duplicate content.
6. Expired/revoked token produces a visible reconnect state.
7. Provider rate limit and transient failures are handled safely.
8. Client review link cannot reveal internal notes or other client records.
9. Private media cannot be fetched without authorization/signed access.
10. Database backup can be restored in a tested recovery procedure.

## Definition of Done

- Acceptance criteria satisfied.
- Tests added/updated and passing.
- Formatter/lint/typecheck/build passing.
- Authorization and tenant scope reviewed.
- Error and loading states handled.
- Documentation updated.
- No secrets or sensitive data in diff/logs.
- Preview reviewed before release.
