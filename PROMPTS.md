# Reusable prompts for ChatGPT/Codex

## 1. Repository orientation

Read `AGENTS.md`, `README.md`, `docs/PROJECT_STATUS.md`, `docs/PRODUCT_THESIS.md`, and relevant docs. Summarize the repository, current phase, approved decisions, unresolved questions, and safest next task. Do not edit files.

## 2. Research a product problem

Research the specified problem using current, reliable sources. Separate firsthand customer evidence, vendor claims, analyst/review evidence, and assumptions. Produce source links, publication dates, event dates where relevant, confidence, and implications for Nexyrium Social. Do not invent customer quotes or market statistics.

## 3. Plan a feature

Read the applicable PRD requirements and architecture decisions. Perform read-only inspection. Propose scope, non-goals, data changes, API changes, UI changes, security concerns, acceptance criteria, tests, migration/rollback implications, and files likely to change. Wait for human approval.

## 4. Implement an approved feature

Implement only the approved plan. Add tests. Run formatter, lint, typecheck, tests, and build. Do not commit, push, deploy, modify DNS, create paid resources, or change production data. Update docs and project status. Report exact evidence.

## 5. Review a diff

Review for correctness, authorization, tenant isolation, data integrity, error handling, performance, accessibility, security, test coverage, and scope. Return prioritized findings with file/line references. Do not edit until asked.

## 6. Release readiness

Review the release against acceptance criteria, test results, database migration and backup plan, environment variables, secrets, monitoring, rollback, provider capability status, and security requirements. Do not deploy. Produce a go/no-go recommendation with evidence and blockers.
