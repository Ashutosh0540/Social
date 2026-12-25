# Nexyrium Social — Customer Validation Synthesis & MVP Decisions

**Document type:** Product decision record / PRD v2.0 input  
**Version:** 1.0  
**Date:** 24 December 2026  
**Status:** Proposed product-owner decisions; real customer validation remains open  
**Source:** `Nexyrium_Social_10_Customer_Validation_Profiles.md`

---

## 1. Executive decision

The supplied validation file is a **research-backed set of ten fictional customer simulations**, not ten interviews. No customers were contacted, no product was tested, and no purchase commitment was obtained. Fictional names, locations, team sizes, costs, hours, willingness-to-pay ranges, ratings, and simulated customer quotations are assumptions. The public discussions cited in the file are separate qualitative evidence and should not be attributed to the fictional profiles.

**Decision:** Use the file to prioritize hypotheses and design a real discovery/pilot programme. Do not mark the market, pricing, demand, or product/market fit as validated.

### Recommended initial customer hypothesis

Start discovery with Indian social media agencies that:

- Manage approximately 8–27 recurring client accounts (hypothesis to test, not a market fact).
- Have roughly 5–20 team members across account management, strategy, design, copy and/or video.
- Sell recurring monthly deliverables.
- Collect briefs and assets from clients.
- Have work that regularly becomes blocked by missing inputs, review delays or repeated revisions.
- Currently coordinate work across several tools and manual trackers.

Also test micro-agencies (3–5 clients) for setup simplicity and price sensitivity, and include at least one agency that is satisfied with its incumbent software as a switching-resistance control.

### Recommended initial product promise

**Nexyrium Social helps social media agencies control client content delivery from brief to approved, ready-to-publish content—with clear ownership, client inputs, revisions, deadlines and proof of what was approved.**

For the first beta, do not promise universal publishing, a complete social inbox, advanced analytics, AI agents or agency profitability automation. Those remain later capabilities until validated and technically proven.

---

## 2. Evidence assessment: what we know and what we do not

| Evidence class | What the source contains | What we may conclude |
|---|---|---|
| Fictional customer simulations | Ten archetypes with workflows, incidents, costs, WTP ranges and simulated quotes | Useful scenarios for testing assumptions; not customer evidence or testimonials |
| Public practitioner discussions | Anecdotes about approvals, client inputs, video feedback, workload, scope, handoffs and reporting | These problems occur in some practitioners' experiences; prevalence and market size are unknown |
| Review-aggregator summaries | Summarized pros/cons for competitor software | Useful for hypotheses; not representative market-wide evidence |
| Simulated impact calculations | Assumed hours multiplied by assumed hourly costs | Illustrative value model only; not measured savings or ROI |
| Simulated WTP | Indicative price ranges by persona | Price hypotheses only; not validated willingness to pay |
| Simulated concept ratings | Fictional intent/rating scores | Must not be presented as survey results, leads or purchase intent |

### Strength of current conclusions

**Problem hypotheses with qualitative support:**

1. Approval and feedback can be fragmented or delayed.
2. Client inputs and source assets can be late, incomplete or unusable.
3. Video feedback and revision history can become ambiguous.
4. Scope creep and workload make delivery harder to control.
5. Campaign readiness and actual publication status need reconciliation.
6. Community-management handoffs can be missed.
7. Monthly reporting requires manual collection and explanation.

**Not established by this file:**

- How common any problem is across Indian agencies.
- Whether agencies will switch from existing tools.
- Whether the proposed solution is usable or materially better.
- Whether the indicated prices will be paid.
- Whether the modeled hours can actually be recovered.
- Whether a proposed social API or integration can support the required workflow.
- Whether these problems are severe enough to become a standalone purchase.

### Evidence cautions

- Individual Reddit posts are anecdotes. Some referenced content was available only as indexed excerpts; identity, location and context may not be independently verified.
- One G2 review summary is an aggregator summary, not direct measurement of market-wide dissatisfaction.
- The causal connection between delayed posting and lower performance is not established by the cited individual post.
- The profile counts are scenario composition, not survey frequency. Do not say “9 out of 10 agencies have this problem.”

---

## 3. Customer segment decision

### Primary segment to validate first

**Recurring-retainer social media agencies with multiple clients and a small-to-mid-sized delivery team.**

Use the simulated NS-CV-003 and NS-CV-008 archetypes as the principal scenario tests:

- NS-CV-003: remote-first agency, 9 clients, 6 team members; tests missing assets, requirements and schedule dependencies.
- NS-CV-008: generalist retainer agency, 27 clients, 19 team members; tests deliverable commitments, workload, scope and owner visibility.

These are scenarios, not real prospects. The suggested segment is a hypothesis because it combines two complementary pain areas.

### Secondary discovery segments

| Segment | Why include it | What to learn |
|---|---|---|
| Micro-agencies (NS-CV-002 archetype) | Tests whether the product is too complex or costly for smaller teams | Setup time, reviewer friction, simple workflow, price sensitivity |
| Video-heavy agencies (NS-CV-004 archetype) | Tests version integrity and richer review requirements | Whether links/timecoded review are essential and whether specialist tools must remain integrated |
| E-commerce / campaign agencies (NS-CV-005 archetype) | Tests campaign readiness and post-approval changes | Multi-variant consistency, timing, status verification and failure recovery |
| Mature agencies with incumbent tools (NS-CV-009 archetype) | Negative control; prevents assuming everyone wants to switch | Coexistence, imports/exports, owner visibility and switching economics |
| Community-management agencies (NS-CV-010 archetype) | Tests a different operational workflow | Supported inbox APIs, handoffs, response ownership and channel coverage |
| Reporting agencies (NS-CV-011 archetype) | Tests outcome reporting and delivery reconciliation | Metric provenance, report production effort and client value |

### Who should not be the initial positioning focus

Do not market the first beta as a universal platform for every business, creator, franchise, community manager and enterprise. The architecture can accommodate future segments, but the first commercial story should target the specific agency workflow we validate.

---

## 4. Product thesis and differentiation to preserve

### Product category

**Social Media Operations Platform for agencies and content teams.**

### Core thesis

The product's central record is not merely a scheduled post. It is a client deliverable moving through a traceable lifecycle:

`Client requirement → brief → required inputs/assets → campaign/deliverable → content item → production task → review/version → approval → ready-to-publish handoff → publication evidence → report`

### Differentiation to build toward

1. **One connected delivery record:** Connect the promise made to a client with the content produced, its assets, tasks, revisions, approval and publication outcome.
2. **Client input collection:** Structured briefs and asset requests tied to specific work, with completeness, due dates, reminders and blocker visibility.
3. **Version-safe approvals:** An approval records the exact version reviewed. A material edit creates a new version and requires reapproval.
4. **Owner delivery visibility:** Show promised, completed, blocked, overdue, awaiting-client and approved deliverables across clients.
5. **Scope and revision accountability:** Track included deliverables and review rounds; make extra-scope requests visible without pretending the system is a full accounting product.
6. **Integration coexistence:** Make it possible to keep Drive, Canva, Frame.io, ClickUp or an incumbent scheduler when replacing them would create friction. Integrate or link first; replace only when the new workflow is demonstrably better.
7. **Trustworthy evidence:** Clearly distinguish drafted, approved, handed off, submitted, published-confirmed, failed and unknown states. Never imply a post was published without confirmation.

Do not claim that any one of these is unique in the market. The differentiation is the connected execution and evidence across the lifecycle, delivered with less friction.

---

## 5. MVP scope decision

### P0 — First usable agency beta

P0 must complete one high-value workflow from setting up a client commitment to producing and approving ready-to-publish content. The P0 product is an **agency content-delivery control system**, not yet a universal publishing and analytics suite.

#### P0-A. Organization, workspace and client foundation

- Create an organization.
- Create client/brand workspaces under that organization.
- Invite internal users.
- Assign workspace access and roles.
- Create client contacts/reviewers.
- Support internal notes separately from client-visible information.
- Record the workspace's brand profile and essential operating context.

#### P0-B. Recurring commitments and deliverables

- Define a monthly or campaign-specific delivery plan per client.
- Specify deliverable types, quantities, target dates and responsible owner.
- Track each deliverable through a clear status.
- Distinguish committed, completed, waived/cancelled and additional-scope work.
- Show delivered-versus-promised counts with drill-down to source records.
- Do not calculate “profitability” from assumed staff cost or incomplete time data.

#### P0-C. Client briefs and required inputs

- Create reusable client intake/brief templates.
- Create a campaign or content brief with objective, audience, offer, dates, required formats, constraints and approval contacts.
- Create itemized asset/input requests with descriptions, examples, due dates and accepted file/link types.
- Provide a mobile-friendly, secure client submission link.
- Track each requested input as requested, received, accepted, rejected/needs replacement or waived.
- Link received assets to the relevant client, campaign, brief and content item.
- Show blocked work when required inputs are missing.
- Preserve a usable external storage workflow; do not force all files into Nexyrium Social when the customer prefers approved Drive links.

#### P0-D. Content record and calendar

- Create a content item linked to a client, campaign and deliverable.
- Store title, format, objective, copy/caption, assets, owner, due date, target channel(s), planned time and status.
- Support platform variants as separate records associated with one parent content item.
- Provide calendar, list and board views of the same underlying records.
- Support filtering by client, owner, campaign, format and status.
- Support rescheduling with an activity record and visible reason where relevant.
- Use a timezone-aware schedule field, but do not label a manual handoff as automatic publishing.

#### P0-E. Tasks, blockers and ownership

- Assign an owner and due date to each task/content item.
- Record dependencies and blocked reason.
- Show who/what the item is waiting for: internal owner, client input, internal reviewer or client reviewer.
- Provide a simple “My work” and agency owner overview.
- Avoid recreating a generic project-management suite; tasks must be linked to client deliverables and content.

#### P0-F. Collaboration, revisions and approval

- Add internal comments and separate client-visible comments.
- Maintain immutable content versions or equivalent version snapshots.
- Create secure, scoped, expiring, revocable client review links.
- Allow external reviewers to review without a full account for low-risk review flows; sensitive actions may require stronger verification.
- Approve or request changes against a specific version.
- Record approver, decision, timestamp, version identifier/hash and comment.
- Define revision round count and show included versus extra rounds when configured.
- Any material edit after approval creates a new version and invalidates the prior approval for that version.
- Support optional approval policies per client/workflow; do not force all trusted clients through mandatory approval.
- Keep an activity/audit timeline for changes and decisions.

#### P0-G. Owner dashboard and export

- Show deliverables due, overdue, blocked, awaiting client input, awaiting review, approved and ready for handoff.
- Show client-level delivery commitments versus completed deliverables.
- Make status counts clickable to their underlying records.
- Export client delivery and content records to CSV; provide an understandable export of media references and relevant metadata.
- Use explicit labels and timestamps. Do not produce false “published” or “performance” indicators.

#### P0-H. Manual publishing handoff

- Allow the team to mark the desired destination, planned date/time and publishing instructions.
- Provide a clear handoff package with final approved asset, caption, hashtags, link and platform-specific notes.
- Track handoff as `ready_for_handoff` / `handed_off` / `publication_unverified` until a person records a verified result or a future connector confirms it.
- Store a manual publication URL/reference and timestamp when entered.
- Do not advertise automatic publishing in P0 unless a specific connector is separately implemented, approved and verified.

### P1 — After the core workflow is used successfully

1. One or more officially supported social publishing connectors, selected from actual customer demand and verified API permissions.
2. Durable scheduler with publication attempts, idempotency, retry policy, reconciliation and actionable failure states.
3. Connection health and reauthorization workflows.
4. Basic delivery reports and client-ready exports based on Nexyrium records.
5. Team workload and capacity views.
6. Actual/estimated time capture and optional time-tracking integration.
7. Retainer and included-revision tracking with editable assumptions.
8. Basic analytics only for metrics available through approved APIs, with source, freshness and time-window provenance.

### P2 — Validate as separate expansions

- Full unified inbox and community management.
- Advanced social listening and competitor intelligence.
- Automated AI-generated strategy and brand intelligence.
- Governed AI agents and multi-step workflow builder.
- Multi-location/branch content variants and location-specific approval rules.
- Timecoded video review or deep Frame.io-style capability.
- Advanced profitability/accounting and billing.
- Enterprise governance, advanced SSO and custom integrations.
- Broad CMS/newsletter/community destinations.

P2 is not cancelled. It is deliberately deferred until demand, technical access and economics justify it.

---

## 6. Explicit non-goals for P0

- No promise to publish to every social platform.
- No universal inbox or support for every message/comment type.
- No attempt to replace Canva, Adobe tools, Premiere, CapCut or Frame.io.
- No full CRM or sales pipeline.
- No accounting, payroll or invoicing engine.
- No “accurate client profitability” calculation without actual cost/time inputs.
- No fully autonomous AI that publishes or sends external responses without configured authorization.
- No multi-location franchise engine until at least two real target customers validate the workflow.
- No advanced competitor tracking or social listening.
- No requirement for every client reviewer to purchase a seat.

---

## 7. Core lifecycle and business rules

### Content lifecycle (proposed)

`idea → brief_pending → inputs_pending → ready_for_production → in_production → internal_review → client_review → changes_requested → approved → ready_for_handoff → handed_off → publication_unverified → published_confirmed`

Other terminal or exception states: `rejected`, `cancelled`, `blocked`, `failed_handoff`.

Rules:

1. A content item may be blocked while waiting for required inputs; blocked work must retain an owner and a reason.
2. A review decision applies only to the immutable content version submitted to that reviewer.
3. A material change after approval creates a new version and requires a new approval according to the configured policy.
4. “Handed off” is not “published.”
5. “Scheduled” is not “published.”
6. A publication status can be `unknown` when the platform response is ambiguous; the system must reconcile rather than blindly retrying.
7. A reviewer link must be scoped to a specific workspace/content/version and be revocable and expiring.
8. Internal comments and client-visible comments must be separately permissioned.
9. A client can be configured for mandatory approval, optional approval or no approval for selected content classes.
10. Revision rounds are configurable; exceeding an included limit creates a visible scope-review request, not an automatic charge.

### Deliverable lifecycle (proposed)

`planned → in_progress → blocked → internal_review → client_review → approved → completed`

Additional states: `waived`, `cancelled`, `overdue`, `out_of_scope_review`.

Delivery metrics must be calculated from auditable records, not manually typed totals alone.

---

## 8. P0 acceptance criteria

Use these as the initial testable baseline. The full PRD should assign stable requirement IDs to each item.

### Client and commitment setup

- Given an authorized organization admin, when they create a client workspace and a monthly delivery plan, then the plan records client, period, deliverable type, quantity, due cadence and owner.
- Given a workspace member without client-admin permission, when they attempt to change the commercial commitment, then the operation is denied and audited.

### Input collection

- Given a brief with required assets, when an authorized client submits an upload or link, then the input is attached to the correct request and its status becomes received/pending acceptance.
- Given an asset request past its due date, when the owner dashboard is opened, then the item appears as overdue/blocked with its owner and client visible.
- Given an expired or revoked upload link, when it is opened, then no upload or file access is granted.

### Content and calendar

- Given a content item linked to a deliverable, when its owner, date or status changes, then calendar/list/board views show the same persisted status and an activity entry.
- Given one parent idea for multiple destinations, when variants are created, then each variant can have its own copy, asset, format, schedule and state without losing the parent relationship.

### Approval and revision

- Given version V1 submitted for approval, when a reviewer approves it, then the approval record references V1 and the reviewer, timestamp and decision.
- Given V1 is approved, when a material change creates V2, then V2 is not treated as approved and the configured review process is triggered.
- Given a reviewer link is expired, revoked or scoped to another version, when used, then the system denies the action.
- Given an internal-only comment, when a client reviewer opens the portal, then the comment is not visible.

### Delivery and handoff

- Given an item is approved, when the team marks it handed off, then the status is `handed_off` or `publication_unverified`, not `published_confirmed`.
- Given a manual publication URL and timestamp are added by an authorized user, when the record is saved, then the history records who supplied the evidence.
- Given an owner views delivery status, when they open an overdue or blocked count, then the dashboard navigates to the corresponding underlying records.

### Tenant isolation and export

- Given a user from Organization A, when they request any record, media object or export owned by Organization B without explicit authorization, then access is denied.
- Given an authorized user requests a client export, when it completes, then the export contains only records the user may access and the export action is audited.

---

## 9. Recommended real customer validation programme

The simulated profiles should become interview guides, not evidence of demand.

### Recruitment target

- 5 agency owners in the primary target segment.
- 3 social media/account managers.
- 2 designers/video producers.
- 2 client-side marketing/founder reviewers.
- Include at least one agency already satisfied with a specialist tool.

Do not recruit only friendly Nexyrium contacts; include people with no existing relationship to the company.

### Interview method

1. Ask the person to walk through the **last completed campaign**, not an idealized workflow.
2. Ask to see anonymized calendars, brief forms, asset folders, approval trails, task boards and reports where they are comfortable.
3. Record source, date, role, client count, team size, tool names, time period and units.
4. Measure actual approval time, reminder effort, missing-input delays, revision rounds, status reconciliation time and current software spend.
5. Ask what they would keep, integrate, replace and refuse to migrate.
6. Only after understanding the workflow, show a prototype.
7. Observe task completion without coaching.
8. Offer a limited, reversible pilot and ask for a real paid commitment after experience.

### Validation thresholds (proposed)

These are decision gates to test, not claims or guaranteed outcomes.

- At least 8 of 12 interviewees independently describe one of the top workflow problems.
- At least 5 agree to complete a prototype usability session.
- At least 3 agree to a time-boxed pilot with defined success measures.
- At least 2 pilot customers provide a real payment or signed paid-pilot commitment before we treat pricing as commercially validated.
- For a workflow pilot, measure a baseline and target at least a 25–30% reduction in the relevant manual effort or cycle time, without increasing errors or creating new client friction.
- Require a zero-tolerance result for publishing an unapproved version in the pilot; publishing must remain manual or limited to a verified connector.

### Data integrity rules

- Do not enter simulated names or companies as CRM prospects.
- Do not publish simulated quotes as testimonials.
- Do not use fictional WTP as a pricing survey.
- Mark every interview as `planned`, `completed`, `no_show`, or `declined` with date and evidence link.
- Distinguish `problem_observed`, `solution_usability_tested`, `pilot_value_measured`, and `paid_commitment_obtained` as separate validation states.

---

## 10. Pricing research decision

The file's price bands are hypotheses only. Do not publish them as established market pricing.

Test pricing with bundles that specify:

- Number of client workspaces.
- Internal seats.
- External reviewers (recommend included/free for P0).
- Social account connections.
- Media/storage allowance.
- Number of recurring deliverables/content items if relevant.
- Support level.
- Publishing connector availability.

Use three methods:

1. Ask what the customer currently spends across all tools and on manual coordination.
2. Ask what measurable result would justify replacing or adding a tool.
3. After a prototype/pilot, offer a concrete paid package and ask for an actual commitment.

Do not set final plan prices until at least three qualified buyers have experienced the workflow and reacted to a specific bundle.

---

## 11. P0 data model implications

The PRD/domain model should include or explicitly decide these entities:

- Organization
- OrganizationMember
- Workspace
- WorkspaceMember
- ClientContact
- BrandProfile
- ServicePackage or DeliveryPlan
- DeliverableDefinition
- DeliverableInstance
- BriefTemplate
- Brief
- InputRequest
- InputSubmission
- Campaign
- ContentItem
- ContentVariant
- ContentVersion
- MediaAsset
- ContentMedia
- Task
- TaskDependency
- Comment
- ReviewRequest
- ApprovalDecision
- ReviewerLink
- RevisionRound
- ActivityEvent / AuditLog
- Notification
- PublishingHandoff
- ManualPublicationEvidence

Do not create every entity before confirming the data semantics. In particular, decide whether a client is an organization, a workspace, or a separate business entity linked to a workspace. Enforce organization ownership and workspace scope through foreign keys, authorization checks and automated cross-tenant tests.

---

## 12. Phase 01 architecture spike acceptance

After product-owner approval of P0, run a small deployable technical proof before creating the full application foundation.

The spike should prove:

1. Next.js frontend build and preview deployment.
2. Node-compatible NestJS API deployment.
3. Managed PostgreSQL connectivity and Prisma migrations.
4. User authentication/session and a tenant-scoped protected endpoint.
5. R2 object upload and short-lived authorized media retrieval.
6. One background job from durable storage/queue through worker execution, with retry and idempotency test.
7. Structured logs, error reporting and secret redaction.
8. Separate development/staging configuration.
9. Database backup and a documented restore test.
10. Rollback to a known-good deployment.

Choose Cloudflare Workers for the API or Next.js only if the exact application dependencies, database access, request lifecycle, job model and observability pass the proof. Otherwise use a Node-compatible application host while retaining Cloudflare for DNS, CDN, security and R2.

---

## 13. Product-owner decisions requested

Before Phase 00 can be marked complete, approve or amend these items:

| Decision | Recommendation | Status |
|---|---|---|
| Initial buyer | Indian recurring-retainer social agencies with roughly 8–27 clients and 5–20 staff as a testable ICP | Proposed |
| P0 product promise | Control client content delivery from brief to approved, ready-to-publish content | Proposed |
| P0 must include | Client/workspace, recurring deliverables, briefs/assets, content calendar, tasks/blockers, version-bound approvals, owner dashboard, exports, manual handoff | Proposed |
| P0 publishing | Manual handoff only; add first official connector after demand and API proof | Proposed |
| External reviewers | No full paid seat required for basic scoped review | Proposed |
| P0 analytics | Delivery reporting from internal records; no broad social performance analytics promise | Proposed |
| P0 AI | No autonomous agent; optional assistive text can follow once core data/permissions exist | Proposed |
| Pricing | Not finalized; validate with paid pilot | Open |
| Full platform ambition | Retain broader roadmap; deliver in staged releases | Approved direction, staged |

---

## 14. Final recommendation

Do not define Nexyrium Social's first release as “a smaller version of every social media tool.” Define it as the best place for a multi-client agency to know:

1. What it promised each client.
2. What information/assets are still missing.
3. What content is being produced and by whom.
4. What is blocked, overdue or waiting for review.
5. Which exact content version the client approved.
6. What is ready to publish and what was actually published.

If we make that workflow materially simpler and more reliable than the current combination of chat, spreadsheets, storage and schedulers, we will have a credible foundation for the larger platform.

**Phase 00 status remains: validation and product-owner approval pending.** This document proposes an MVP decision baseline; it does not convert fictional simulations into real validation or automatically approve the PRD.
