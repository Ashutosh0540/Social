# Development workflow with ChatGPT, Codex, and GitHub

## Roles for the tools

- ChatGPT chat: product reasoning, architecture discussion, research synthesis, task breakdown, and review.
- Codex: inspect and modify the repository, run commands/tests, implement bounded tasks, and prepare diffs.
- GitHub: source control, issue tracking, pull requests, code review, and CI history.
- Human owner: approves requirements, architecture, security decisions, dependencies, credentials, commits/pushes, and deployments.

## Recommended loop

1. Select one issue with a clear outcome.
2. Ask Codex for a read-only inspection and implementation plan.
3. Review scope, files, assumptions, risks, and acceptance criteria.
4. Approve implementation.
5. Codex implements only that scope.
6. Run formatter, lint, typecheck, tests, and build.
7. Inspect the diff; ask for a review pass.
8. Update docs and `PROJECT_STATUS.md`.
9. Create a pull request and inspect the preview.
10. Merge/deploy only after explicit review and required gates.

## Prompt template

"Read `AGENTS.md`, `docs/PROJECT_STATUS.md`, the relevant PRD requirements, and applicable architecture decisions. First perform a read-only inspection. Do not edit files yet. Propose a bounded implementation plan with affected files, acceptance criteria, tests, risks, and non-goals. Identify unknowns instead of inventing requirements. Wait for approval before implementation."

## Implementation prompt

"Implement only the approved plan. Keep the diff focused. Add/update tests. Run the relevant formatter, lint, typecheck, tests, and build. Do not commit, push, deploy, change DNS, access paid resources, or modify production data. Update documentation and project status. Report exact evidence and remaining issues."

## Review prompt

"Review this diff for correctness, security, tenant isolation, error handling, race conditions, accessibility, performance, test coverage, and scope. Do not change files yet. Rank findings by severity and cite file/line locations."

## Branch convention

- `main`: production-ready code.
- `staging`: integrated pre-production code, if a separate branch is useful.
- `feature/<short-name>`: feature work.
- `fix/<short-name>`: bug fixes.

Keep branches short-lived. Prefer pull requests over direct edits to `main`.
