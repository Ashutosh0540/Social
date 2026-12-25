# Nexyrium internal design partner audit

**Purpose:** Investigate Nexyrium’s real agency workflows as the first internal design partner for Nexyrium Social.  
**Status:** Audit not yet conducted; all current-process findings are **pending internal audit**.  
**Owner:** TBD.  
**Date range:** TBD when audit sessions are scheduled.

## 1. Role and evidence boundary

Nexyrium operates an agency and will be the first internal design partner. Its workflows can help identify real operational requirements, test prototypes, and assess whether a proposed workflow fits day-to-day agency work.

Internal design-partner evidence does **not** establish external market demand, representativeness, willingness to pay, switching intent, market prevalence, or product-market fit. External validation with agencies that are not Nexyrium remains a separate Phase 00 requirement.

No Nexyrium workflow, employee feedback, tool use, time spent, savings, or business outcome has been supplied in this repository. Every field below is therefore marked **Pending internal audit** until observed or documented. Do not fill fields from assumptions, fictional customer simulations, or estimates presented as measured facts.

## 2. Audit method and recordkeeping

For each workflow:

1. Ask the people who perform, approve, and receive the work to walk through a recent completed example, not an idealized process.
2. Observe the real artifact trail where permitted: forms, briefs, task records, files, comments, approval decisions, schedules, reports, and handoffs.
3. Record the date, observer, participant role, workflow period, source artifact, units, and any gaps. Separate directly observed facts, participant-reported facts, interpretations, and hypotheses.
4. Record time only when measured or supported by a clear participant estimate with method and time period. Preserve ranges and uncertainty; do not convert estimates into measured savings.
5. Note sensitive/client information and redact or store it using Nexyrium’s approved internal privacy practices. Do not copy client data into product documents without authorization.
6. Confirm the findings with participants before translating them into product requirements.
7. Keep evidence links in the internal audit record. Do not publish employee comments as testimonials or external customer evidence.

## 3. Workflow audit register

### 3.1 Client onboarding

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit (identify sales/account/operations/client roles only after confirmation).
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; no issue is asserted yet.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Measure elapsed time, active staff time, waiting time, and period/sample separately where feasible.
- **Proposed product solution:** P0 hypothesis—organization client setup, contacts, workspace access, brand profile, and onboarding status linked to delivery work.
- **Evidence required:** Observe at least one recent onboarding end to end; artifacts/checklist; handoffs and re-entry; participant-confirmed roles; dated time sample and definition; missed/duplicated information; client friction; data/privacy constraints.

### 3.2 Client requirements and briefs

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; do not assume briefs are incomplete or fragmented.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Separate writing, clarification, waiting for answers, and rework.
- **Proposed product solution:** P0 hypothesis—reusable brief structure with client response, required fields, contacts, due dates, and traceability to campaign/deliverable/content.
- **Evidence required:** Recent brief examples; question/answer revisions; missing-field follow-up; who owns the source of truth; turnaround timestamps; participant-confirmed effect of incomplete or changed requirements.

### 3.3 Marketing campaigns

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Distinguish campaign setup, coordination, status reconciliation, and waiting.
- **Proposed product solution:** P0 hypothesis—campaign record connected to client, delivery plan, deliverables, content, owners, due dates, and blockers.
- **Evidence required:** Recent campaign plan and actual status trail; relationship between campaign and recurring commitments; change/waiver handling; owner view; date/timezone use; evidence for any reported delay or scope issue.

### 3.4 Content planning and production

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit (identify strategy, account, copy, design, video, and review roles only if present in observed work).
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Separate planning, creation, coordination, idle/wait time, and rework; do not label total elapsed cycle as labor time.
- **Proposed product solution:** P0 hypothesis—content item linked to a client deliverable, with platform variants, owner, due date, assets, status, and shared calendar/list/board views.
- **Evidence required:** Recent content batch from plan through production; actual record identifiers/relationships; variant changes; scheduling and rescheduling history; ownership changes; participant-confirmed points of friction.

### 3.5 Designer and employee assignments

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; do not assume workload is invisible or assignments are missed.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Capture assignment/reassignment effort and wait separately from creation time.
- **Proposed product solution:** P0 hypothesis—assign owner and due date, show “My work,” dependencies, waiting party, and blocked reason; P1 capacity views only if useful.
- **Evidence required:** Recent assignments and reassignment trail; workload planning artifacts; dependency/blocker examples; role permissions; actual time data only if a reliable source exists; employee feedback gathered without coercion.

### 3.6 Creative revisions

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit (include creator, reviewer, account manager, client roles as evidenced).
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; no revision count or ambiguity is assumed.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Record number of cycles, active rework time, waiting time, and revision scope separately; state sampling period and source.
- **Proposed product solution:** P0 hypothesis—immutable content versions, internal/client-visible comments, exact-version review, revision-round visibility, and a scope-review prompt without automatic charging.
- **Evidence required:** Version/file history from recent work; actual review cycles; comments and change requests; what constitutes material change; how included scope is defined; examples of incorrect or ambiguous feedback if observed.

### 3.7 Client approvals

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; do not assume approval delays or lost decisions.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Separate time to prepare/send, client wait, reminders, and internal processing.
- **Proposed product solution:** P0 hypothesis—configurable mandatory/optional/no-approval policy; scoped reviewer access; decision tied to exact version; material edits require the configured approval path again.
- **Evidence required:** Approval policy for real clients/content classes; timestamped request and decision examples; named versus link-based review; who can approve; treatment of late changes/revocation; participant confirmation of legally/operationally meaningful approval evidence.

### 3.8 Publishing and distribution

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; API availability and publishing failures are not presumed.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Distinguish preparation, external publishing, confirmation, recovery, and reporting.
- **Proposed product solution:** P0 hypothesis—approved-version handoff package and separate manually supplied publication evidence. P1 connector/scheduler only if real demand and official API evidence justify it.
- **Evidence required:** Recent destination/channel examples, authorized account types, actual handoff artifacts, who publishes, confirmation source, failed/unknown outcomes if any, API/account permissions to investigate, and explicit examples of what “published” means internally.

### 3.9 Project deadlines and delivery

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Measure active status reporting/reconciliation and elapsed lateness separately.
- **Proposed product solution:** P0 hypothesis—delivery plan and individually traceable deliverables with due date, owner, dependency, blocked/overdue state, and source-backed promised-versus-completed dashboard.
- **Evidence required:** Real client commitment records; how quantity/date changes, partial completion, waivers, cancellations, and additional scope are handled; due-date timezone; source artifacts for status counts; any existing service-level definitions.

### 3.10 Reporting and profitability

- **Current process:** Pending internal audit.
- **People involved:** Pending internal audit.
- **Tools used:** Pending internal audit.
- **Problems observed:** Pending internal audit; manual effort or poor profitability visibility is not assumed.
- **Workarounds:** Pending internal audit.
- **Time spent:** Pending internal audit. Measure report preparation/reconciliation and period covered; do not infer savings.
- **Proposed product solution:** P0 hypothesis—source-backed delivery reporting and CSV export. P1 optional time/retainer tracking; no profitability claim without actual, approved cost/time inputs and defined accounting rules.
- **Evidence required:** Recent internal/client report; source systems and definitions; reconciliation steps; actual versus estimated hours; cost data provenance/access rights; retainer terms and amendments; validation by finance/agency owner before any profitability metric.

## 4. Cross-workflow synthesis (complete only after audit)

Do not fill conclusions until evidence is collected.

| Synthesis question | Current finding |
|---|---|
| Repeated handoffs and source-of-truth boundaries | Pending internal audit |
| Most costly/repeated observed problem | Pending internal audit |
| Workflow variation by client/service/content type | Pending internal audit |
| Existing tools to retain, link, import, or replace | Pending internal audit |
| Required roles and access boundaries | Pending internal audit |
| Baseline effort/cycle time and measurement confidence | Pending internal audit |
| P0 requirements confirmed, revised, or rejected | Pending internal audit |
| Employee/client usability and adoption risks | Pending internal audit |
| Internal pilot success measures | Pending internal audit |

## 5. Relationship to external validation

Nexyrium is the first design partner, not the sole validation population. Internal audit can establish how Nexyrium works and whether the proposed solution fits its own operation. It cannot establish that independent agencies share the same problems, will switch, will pay, or represent a broader market.

Phase 00 must separately recruit external agencies with no Nexyrium employment/ownership relationship. Include different operating sizes and an agency satisfied with incumbent tools as a switching-resistance control. Record external evidence separately from this internal audit and from fictional scenario material. Do not combine counts or imply that one internal agency is a representative customer sample.

## 6. Completion criteria

- Each workflow has a dated walkthrough with participant roles and evidence sources.
- Current process, tools, problems, workarounds, and time fields distinguish observation from report and remain pending where evidence is unavailable.
- Participants review the factual summary for their workflows.
- Proposed solutions are mapped to PRD requirement IDs and discrepancies are recorded as changes/questions, not silently overwritten.
- Internal pilot hypotheses and baseline measures are defined from observed workflows.
- External agency discovery remains separately scheduled and tracked in Phase 00; internal findings are not counted toward external interview or paid-validation thresholds.
