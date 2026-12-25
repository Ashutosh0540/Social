# Repository instructions for coding agents

## Product context

Nexyrium Social is a Nexyrium-owned Social Media Operations Platform for agencies, businesses, and creators. It is not a consumer social network. Its intended lifecycle includes client operations, content production, collaboration, approvals, publishing, engagement, analytics, and agency operations.

## Read before working

For every task, read:
1. `README.md`
2. `docs/PRODUCT_THESIS.md`
3. `docs/PROJECT_STATUS.md`
4. The relevant requirements in `docs/PRD.md`
5. The relevant architecture and decision records in `docs/`

If the repository contains a newer approved requirement than this file, follow the newer approved requirement and propose an update to this file where needed.

## Working rules

- Begin non-trivial tasks with a read-only inspection and a short implementation plan.
- State assumptions and unresolved questions. Do not turn assumptions into product facts.
- Work on one bounded issue or phase at a time.
- Do not silently expand scope or redesign unrelated modules.
- Preserve existing working code and configuration unless the task explicitly requires a change.
- Prefer small, reviewable changes and reusable components/modules.
- Use strict TypeScript. Avoid `any`; justify unavoidable use.
- Validate inputs at system boundaries and enforce authorization on the server, not only in the UI.
- For tenant-owned data, verify organization/workspace access on every relevant server path.
- Never expose secrets, tokens, private customer data, or environment values in logs or client bundles.
- Never claim an integration works unless it has been tested against the provider's current official API and the required credentials/permissions.
- Distinguish `mock`, `manual handoff`, `beta`, `provider approval required`, and `production verified` integration states.
- Add or update tests for behavior changes.
- Update the relevant documentation and `docs/PROJECT_STATUS.md` when a task changes decisions, scope, setup, or phase status.

## Verification

Before calling a task complete, run the applicable formatter, linter, type checker, unit/integration tests, and production build. Report exact commands and results. If a command cannot be run, state why; do not imply it passed.

## Safety and external actions

- Do not deploy, change DNS, create paid resources, modify production data, rotate secrets, send customer notifications, or make external provider changes without explicit human approval.
- Do not run destructive database commands against staging or production without explicit approval and a verified backup/rollback plan.
- Do not commit or push unless the human explicitly asks for that action.
- Do not add dependencies without explaining why and checking maintenance/security considerations.

## Output format for each task

1. What you inspected.
2. Proposed plan and files likely to change.
3. Assumptions/risks.
4. Implementation summary.
5. Tests and exact outcomes.
6. Documentation/status updates.
7. Remaining work.
