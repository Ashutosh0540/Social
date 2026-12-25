# Product Requirements Document — Nexyrium Social v2.0

**Status:** Reconciled draft for product-owner approval; real customer validation outstanding.  
**Version date:** 2026-12-24  
**Supersedes:** No source PRD v1.0 was present in this repository. See [`archive/README.md`](archive/README.md).  
**Product:** Nexyrium-owned Social Media Operations Platform.

## 1. Product summary

Nexyrium Social is a multi-tenant operations workspace for agencies and content teams. The proposed P0 promise is to help agencies control client content delivery from brief to approved, ready-to-publish content—with clear ownership, inputs, revisions, deadlines, and proof of what was approved. P0 is an agency content-delivery control system; it does not promise universal publishing or broad social analytics.

### Product outcomes

- Reduce fragmentation and missing handoffs across client content operations.
- Make ownership, deadlines, blockers, approvals, and delivery status visible to authorized people.
- Preserve traceability from brief through approved content and publishing outcome.
- Make promised work, missing inputs, owners, blockers, review states, approval evidence, and manual publishing handoff visible.
- Support provider actions only after capability, account eligibility, permissions, approval, and verification are established.

### Non-goals for the first release

- Consumer social network, public creator feed, or social discovery graph.
- Replacing professional design/editing applications.
- Universal automatic publishing, a complete social inbox, broad performance analytics, or guaranteed API access to every destination.
- Full CRM, accounting, profitability, advanced workflow builder, social listening, or autonomous AI actions before demand and governance are validated.

## 2. Scope, assumptions, and constraints

### Working assumptions (not customer facts)

- Recurring-retainer social media agencies in India are the initial segment hypothesis to validate. Client-count/team-size ranges in the synthesis are fictional scenario parameters, not market evidence.
- A content deliverable is the main unit connecting client request, work, review, and delivery.
- One organization may operate multiple workspaces; clients/brands are organization-owned and assigned to one or more workspaces only if the product policy allows it.
- External publishing is conditional on official provider capabilities, permissions, app approval, and account eligibility.
- Modular monolith is the approved working architecture; runtime and vendors remain undecided.
- The customer-validation synthesis supplies proposed MVP decisions and fictional archetypes. No interviews, pilot, purchase commitment, or real customer measurements have been completed or established by it.

### Constraints

- Tenant authorization is enforced on the server on every protected path.
- PostgreSQL is the proposed system of record; no schema or provider has been approved.
- Media binaries belong in object storage, with access metadata and ownership in PostgreSQL.
- External side effects must be auditable, retry-safe, and recoverable.
- No customer research, provider approval, implementation, or production readiness is claimed by this document.

### Proposed release scope (pending real validation and owner approval)

- **P0 — First agency beta:** organization/workspace/client foundation; client contacts and brand profile; recurring delivery plans and source-backed deliverables; briefs and itemized asset/input collection (including externally stored links); content items and destination variants; calendar/list/board over the same records; assignments, dependencies and blockers; internal/client collaboration; immutable versions and policy-based exact-version approval; scoped reviewer links; revision-round visibility; agency owner dashboard; CSV delivery/content export; manual publishing handoff and separately labeled manual publication evidence.
- **P1 — Proven core workflow expansions:** selected officially supported publishing connector(s), durable scheduler and reconciliation, connection health, delivery reporting improvements, team capacity, actual/estimated time capture, retainer/revision allowance tracking, approved provider metrics, and broader import/export.
- **P2 — Separate expansion bets:** unified engagement inbox, social listening/competitor intelligence, advanced AI and governed agents/workflow builder, multi-location franchise rules, deep timecoded video review integration, advanced profitability/accounting, enterprise governance/SSO, and broad CMS/newsletter/community destinations.

P0/P1/P2 are product-owner proposals synthesized from hypotheses and scenarios. They are not evidence of customer demand, and a P1 connector does not imply any provider API capability is available.

## 3. Roles and personas

Roles are organization/workspace scoped. A person's effective permission is the intersection of role grants and resource scope. Client roles can only access explicitly shared client-portal resources.

| Role | Primary job | Default authority |
|---|---|---|
| Organization owner | Own subscription, organization, security, and member lifecycle | All organization operations, role assignment, integrations, export/deletion requests |
| Organization admin | Configure workspace and team operations | Organization/workspace setup and membership; cannot transfer ownership unless policy permits |
| Agency manager | Coordinate clients, campaigns, workload, and delivery | Manage assigned clients/campaigns/content, internal review, schedules within policy |
| Account manager | Gather briefs/assets and coordinate client feedback | Manage assigned clients, requests, content coordination, and client-facing handoff |
| Creator | Produce copy/design/video and submit work | Edit assigned drafts, attach authorized media, respond to review |
| Internal reviewer | Check quality, brand, and compliance | Review assigned content and request changes; publish only if separately granted |
| Publisher | Connect/operate destinations and execute approved schedules | Manage assigned connections and publication actions; no unrelated org administration |
| Analyst | Review delivery and performance | Read authorized content and analytics; no mutation by default |
| Client reviewer | Provide inputs and review shared deliverables | View explicitly shared items, upload requested assets, comment, approve/request revision when enabled |
| Automation/service actor | Execute a recorded system job | Narrow, time-bound capability and tenant context from a verified job record; no interactive login |

Role names are defaults for requirements, not a locked role catalogue. Custom roles, seat rules, and client identity requirements need validation.

## 4. Core journeys

### J1 — Create and deliver client content

Agency manager/account manager creates or selects a client and campaign, records deliverables and due dates, gathers a brief and required assets, assigns production, and tracks review through completion. Each action is tenant-checked and activity is attributable.

### J2 — Collect client inputs

Account manager creates an asset request with required items, due date, and client-visible instructions. Client reviewer opens an authorized portal or scoped link, uploads files and answers questions, and sees receipt/status. Internal notes and unrelated resources remain hidden.

### J3 — Produce and revise content

Creator edits a content item and destination variants, attaches media, and submits a specific version for internal review. Reviewer approves or requests changes with comments. Changes create a new immutable version and preserve prior review history.

### J4 — Obtain client approval

Authorized reviewer selects a version for client review. Client reviewer sees only shared content and relevant comments, then approves that exact version or requests changes. Any subsequent edit produces a new version that is not covered by the prior decision.

### J5 — Prepare and hand off content

Publisher prepares an approved variant and its destination-specific files, copy, links, and instructions. The team records a handoff without representing it as publication. An authorized user may later enter a publication URL/reference and timestamp as manual evidence.

### J6 — Review delivery outcomes

Owner/manager views committed versus completed deliverables, blocked/overdue/awaiting-input/review items, and underlying source records. Broad provider analytics are deferred; any future metric must show source, time window, and freshness.

## 5. Information architecture (proposed)

1. Organization/workspace switcher and team settings.
2. Overview: due work, blockers, approvals, publication health.
3. Clients and brands: overview, contacts, briefs, requests, deliverables.
4. Campaigns and content calendar/list/board.
5. Content workspace: editor, variants, media, version history, review activity.
6. Client review portal: shared brief/request/content and decisions.
7. Media library with access and usage context.
8. Publishing: connections, capability status, schedules, attempts, reconnect actions.
9. Reports and analytics.
10. Organization settings: members, roles, integrations, audit, data controls.

Screens and navigation are hypotheses pending workflow validation.

## 6. Permission matrix

Legend: **M** manage/create/update; **R** read; **A** approve/request revision; **P** publish/schedule; **C** configure; **—** no access. Every grant is scoped to the actor's organization and assigned workspace/client unless stated. Owner/admin powers do not bypass tenant boundaries.

| Capability/resource | Owner | Org admin | Agency manager | Account manager | Creator | Internal reviewer | Publisher | Analyst | Client reviewer |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Organization settings and ownership | M | C* | — | — | — | — | — | — | — |
| Workspace settings | M | M | C* | — | — | — | — | — | — |
| Member/invitation management | M | M* | — | — | — | — | — | — | — |
| Role assignment | M | M* | — | — | — | — | — | — | — |
| Client/brand records | M | M | M | M* | R* | R* | R* | R | R* |
| Briefs and asset requests | M | M | M | M | R* | R* | R* | R | R* |
| Client upload/respond | — | — | — | — | — | — | — | — | M* |
| Campaigns/deliverables | M | M | M | M* | R* | R* | R* | R | R* |
| Delivery plan / commitment terms | M | M* | M* | M* | R* | R* | R* | R | — |
| Assigned content drafts/variants | M | M | M | M | M* | R* | R* | R | R* |
| Internal review decision | M | M | A | A* | — | A* | — | — | — |
| Client approval/revision decision | — | — | R | M* | — | R | — | — | A* |
| Media read/upload/delete | M | M | M | M* | M* | R* | R* | R* | M* |
| Social connection management | M | C* | C* | — | — | — | M* | R* | — |
| Schedule/publish content | M | C* | P* | — | — | — | P* | — | — |
| Analytics read/export | M | M | R | R* | R* | R* | R* | R | — |
| Audit log read | M | R* | R* | — | — | — | R* | — | — |
| Data export/deletion request | M | M* | — | — | — | — | — | — | — |

`*` requires assignment, workspace scope, explicit delegation, client sharing, or policy configuration. Client reviewers cannot see internal-only comments, unshared variants, other clients, organization settings, or provider credentials. Service actors receive separate least-privilege grants rather than inheriting a human role. This matrix is a proposed baseline; final roles and exceptions require product/security approval.

## 7. Functional requirements

Priority meaning: **P0** needed for the first usable release, **P1** important follow-on, **P2** later/conditional. Priority is a proposed ordering, not validated customer demand. Requirements use Given/When/Then acceptance criteria. Unless specified, all operations require authenticated identity, server-side authorization, input validation, tenant scoping, and safe error responses.

### Identity, tenancy, and audit

| ID | Pri. | Requirement and acceptance criteria | Edge cases / dependency |
|---|---|---|---|
| TEN-001 | P0 | Create an organization and initial owner. **Given** a new verified user **when** organization creation succeeds **then** the user is its owner and a tenant scope exists before tenant data is created. | Duplicate request; account already belongs to org; identity provider unresolved. |
| TEN-002 | P0 | Support organization/workspace membership and invitations. **Given** an invite for a role and scope **when** a valid invite is accepted **then** membership is created only in that scope; expired, revoked, reused, or mismatched invites fail safely. | Email change, existing member, role revoked during invite. |
| TEN-003 | P0 | Enforce tenant and workspace access on every API, query, export, job, and media path. **Given** actor A and resource owned by tenant B **when** any read or mutation is attempted **then** no B data is disclosed or changed and the event is auditable where appropriate. | Search, bulk endpoints, guessed IDs, async jobs, cache keys. |
| TEN-004 | P0 | Enforce role permissions server-side. **Given** an actor without an action grant **when** the action is requested **then** it is rejected regardless of UI state. | Membership revoked mid-session; role changed; direct API calls. |
| TEN-005 | P0 | Record consequential activity with actor, tenant, target, action, time, and outcome. **Given** a role, approval, export, connection, or publication action **when** it completes or fails materially **then** an auditable record is retained without secrets. | Redaction, retention, audit access policy unresolved. |

### Client operations, campaigns, and assets

| ID | Pri. | Requirement and acceptance criteria | Edge cases / dependency |
|---|---|---|---|
| OPS-001 | P0 | Manage client/brand records and authorized contacts. **Given** an authorized member **when** a client is created or edited **then** it remains within the organization and only authorized contacts are visible. | Duplicate names; archive versus delete; cross-workspace policy. |
| OPS-002 | P0 | Capture a structured brief and responses. **Given** a client/deliverable brief **when** required fields are submitted **then** answers and submitter/time are retained and incomplete required fields are reported. | Draft save, changed brief schema, anonymous portal unresolved. |
| OPS-003 | P0 | Maintain client brand profile and operating context. **Given** an authorized client team member **when** brand guidance or contacts change **then** the current profile is visible to scoped work and its change history is attributable. | Profile visibility to client users, sensitive fields, profile versioning. |
| CAMP-001 | P0 | Create campaigns and associate deliverables/content. **Given** a scoped client **when** a campaign is created **then** linked records share a valid tenant and permitted workspace/client scope. | Campaign spans workspaces? policy open. |
| CAMP-002 | P0 | Track campaign dates, owner, status, and deliverable progress. **Given** changed dates or archived campaign **when** status is viewed **then** dependent items remain traceable and overdue status uses an explicit timezone rule. | Date boundary/timezone, deletion, partial completion. |
| DEL-001 | P0 | Define client delivery plans and deliverable types/instances with period, quantity, target dates, owner, and status. **Given** an authorized manager **when** a plan is created for a client period **then** promised units and generated deliverable instances are individually traceable. | Plan changes mid-period, duplicate plan, unknown calendar cadence. |
| DEL-002 | P0 | Distinguish committed, completed, waived/cancelled, and additional-scope work and report delivered-versus-promised counts from source records. **Given** an authorized user changes a deliverable outcome **when** the client summary is viewed **then** totals reconcile to drill-down records and never rely only on manually entered totals. | Partial completion, late scope change, re-opened deliverable. |
| ASSET-001 | P0 | Create scoped asset requests with item requirements, due date, instructions, and status. **Given** a client reviewer with an active share **when** the request is opened **then** only the assigned request is visible. | Revoked/expired link, unauthorized contact, duplicate request. |
| ASSET-002 | P0 | Accept authorized uploads with type/size validation, ownership metadata, and private access. **Given** an allowed file **when** upload completes **then** metadata/checksum/owner are recorded; invalid, oversized, interrupted, or duplicate uploads produce recoverable feedback. | Malware scanning, resumable upload, quotas and size limits unresolved. |
| ASSET-003 | P0 | Track each requested input as requested, received, accepted, rejected/needs-replacement, or waived, and expose blocked work for missing required inputs. **Given** a required input is late or rejected **when** an owner views work status **then** the blocker, owner, client, due date, and next action are visible. | Optional versus required input, replacement, waiver, rejected external link. |
| ASSET-004 | P0 | Permit approved external storage links as input references while retaining source, access state, and relationship to client/campaign/content. **Given** a customer uses an approved external storage workflow **when** a link is submitted **then** it is recorded without implying Nexyrium controls or has verified access to the remote file. | Link expires, access is revoked, link exposes unrelated files. |
| ASSET-005 | P0 | Make client brief and asset submission usable on mobile through secure scoped access. **Given** an authorized client reviewer opens a request on a supported mobile browser **when** they answer or submit a file/link **then** they can complete the task without exposing unrelated content. | Browser support matrix, interrupted upload, accessibility. |

### Content, collaboration, and approval

| ID | Pri. | Requirement and acceptance criteria | Edge cases / dependency |
|---|---|---|---|
| CONTENT-001 | P0 | Create content items linked to client/campaign/deliverable with owner and due date. **Given** valid scoped parents **when** content is created **then** parent relationships are validated and tenant-consistent. | Orphaned content, parent archived, optional campaign. |
| CONTENT-002 | P0 | Support destination-specific variants without duplicating the parent content record. **Given** multiple destinations **when** variants are edited **then** text/media/schedule/capability can vary by destination and parent history remains linked. | Unsupported destination, variant deletion after approval. |
| CONTENT-003 | P0 | Maintain immutable content versions and version hashes. **Given** a saved change after a version is established **when** content is updated **then** a new version is recorded and previous versions remain readable to authorized actors. | Concurrent edit conflicts, autosave, hash canonicalization. |
| CONTENT-004 | P0 | Attach media to content with tenant and access checks. **Given** a private asset **when** an authorized user attaches or views it **then** its access is checked independently from the content link. | Asset deleted/revoked; cross-client reuse policy. |
| CONTENT-005 | P0 | Provide calendar, list, and board views over the same content/deliverable records with filters by client, owner, campaign, format, and status. **Given** a user changes a record **when** another view is opened **then** all views reflect the same persisted state and permission scope. | Stale cache, date/timezone boundaries, large result sets. |
| CONTENT-006 | P0 | Record schedule/date changes with actor, time, old/new value, and optional reason. **Given** a schedule is moved **when** saved **then** the activity timeline records the change and dependent due/overdue views recalculate. | Concurrent reschedule, client notification policy, calendar timezone. |
| COLLAB-001 | P0 | Support internal comments and mentions with visibility scope. **Given** an internal comment **when** a client reviewer views shared content **then** internal comments and mention targets are not exposed. | Email notifications, removed users, mention privacy. |
| REV-001 | P0 | Submit a version for internal review and record reviewer decisions. **Given** a submitted version **when** a reviewer approves or requests changes **then** decision, actor, timestamp, version ID/hash, and comment are retained. | Reviewer self-approval policy unresolved; stale version decision. |
| REV-002 | P0 | Share an exact version to client review and accept approve/request-changes decisions. **Given** an active authorized client review **when** a decision is made **then** it is bound to the shared immutable version and cannot mutate or approve another version. | Anonymous identity, expired link, duplicate submission, stale link, legal meaning of approval. |
| REV-003 | P0 | A material edit after approval creates a new version and requires configured reapproval; previous approval remains historical and does not authorize the new version. **Given** V1 is approved **when** a material change creates V2 **then** V2 is unapproved and publication/handoff eligibility is recalculated. | Define material fields; scheduling race; editing while review is pending. |
| REV-004 | P0 | Support client approval policies per client/workflow/content class: mandatory, optional, or not required. **Given** a policy is configured **when** a variant reaches review **then** only the configured steps are required and the current policy is visible in activity history. | Policy change while review is open, unauthorized bypass, default policy. |
| REV-005 | P0 | Keep internal and client-visible comments separate and show revision rounds/included versus additional-scope review when configured. **Given** review feedback is entered **when** a client or agency user views the item **then** only permitted comments are shown and exceeding configured rounds creates a scope-review request, never an automatic charge. | Reopen, multi-reviewer comments, configured round definition, privacy. |
| REV-006 | P0 | Support secure reviewer links scoped to a workspace, item and exact version, with expiry, revocation, least privilege, and audit. **Given** a link is expired, revoked, or points to another version **when** used **then** access/action is denied without revealing other resources. | Link forwarding, replay, identity assurance for sensitive action. |
| REV-007 | P0 | Permit basic external review through scoped reviewer access without requiring a paid internal seat. **Given** an invited client reviewer has only a scoped review grant **when** they review or decide **then** they cannot access internal workspace features or unrelated client data. | Seat/pricing packaging and identity assurance remain validation decisions. |
| TASK-001 | P0 | Assign an owner and due date to each task/content item and track completion. **Given** an assignee loses workspace membership **when** work is viewed **then** the record remains visible to authorized managers and is flagged for reassignment. | Workload and notification policy. |
| TASK-002 | P0 | Track dependencies and the party an item is waiting on (internal owner, client input, internal reviewer, or client reviewer). **Given** an unmet dependency **when** status is viewed **then** the item is visibly blocked with reason, owner, and next action. | Dependency cycle, stale blocker, removed owner. |
| TASK-003 | P0 | Provide scoped “My work” and agency owner views of due, overdue, blocked, awaiting-input, awaiting-review, approved, and handoff-ready records. **Given** a user opens a status count **when** they select it **then** the list contains only records represented by that count and that user may access. | Timezone, filters, stale counts, no-access records. |
| TASK-004 | P1 | Provide workload/capacity views from assigned work and due dates. **Given** an authorized manager **when** capacity is viewed **then** source tasks and date range are visible and no inferred labor cost/profit is presented. | Incomplete assignments and leave/calendar data. |

### Publishing, integrations, and analytics

| ID | Pri. | Requirement and acceptance criteria | Edge cases / dependency |
|---|---|---|---|
| INT-001 | P1 | Maintain per-connection capability and verification state before offering any connector action. **Given** a destination/account/type combination **when** a capability is offered **then** supported action, scopes, eligibility, evidence date, and verification state are recorded. | API changes, app review, expired evidence. |
| INT-002 | P1 | Connect/disconnect provider accounts with secure OAuth lifecycle. **Given** an authorized connector manager **when** OAuth completes **then** state is validated, tokens are encrypted/referenced securely, scopes are recorded, and disconnect/revocation is reflected. | OAuth state replay, refresh failure, provider app approval. |
| PUB-001 | P1 | Schedule a client-approved variant through a verified connector only when permission and capability permit. **Given** approved current version and eligible destination **when** a publisher schedules it **then** schedule, timezone, actor, and exact version are persisted. | Unsupported capability, revoked approval, account disconnect. |
| PUB-002 | P1 | Execute durable connector publication attempts with idempotency, retries, and visible outcomes. **Given** a due schedule **when** delivery is retried or duplicated **then** duplicate external publication is prevented where provider supports idempotency, and attempt history is retained. | Provider timeout after success, rate limit, token expiry, partial batch. |
| PUB-003 | P1 | Reconcile ambiguous/failed connector publication outcomes. **Given** an unknown provider result **when** reconciliation runs or an operator intervenes **then** the item is not blindly re-published and final state/evidence is recorded. | Provider lacks lookup API; manual support workflow. |
| PUB-004 | P0 | Support manual handoff where API publishing is unavailable. **Given** a prepared approved variant **when** publisher prepares or marks handoff **then** the package contains destination, planned time, final copy/assets/links/hashtags/notes, references the exact approved version, and clearly says publishing remains external/manual. | Missing attachment, destination change, approval revoked, incomplete handoff. |
| PUB-005 | P0 | Record handoff and manual publication evidence as separate states. **Given** a package is handed off **when** saved **then** state is `handed_off` or `publication_unverified`; only an authorized evidence entry can record a URL/reference, timestamp and submitter for `published_confirmed`. | Incorrect URL, unverifiable claim, duplicate evidence, correction history. |
| PUB-006 | P1 | Provide connection health and reauthorization workflows for selected connectors. **Given** credentials expire or are revoked **when** the connection is checked **then** affected scheduled work is held in an actionable state and authorized users can reconnect safely. | Revocation race, missing scopes, account ownership change. |
| DATA-001 | P1 | Import/export authorized records in documented formats. **Given** an authorized scoped import/export **when** processed **then** schema, tenant boundaries, validation errors, duplicates, partial failures, and completion are reported without exposing unrelated data. | CSV formula injection, partial import, duplicate resolution. |
| DATA-002 | P0 | Export authorized client delivery/content records to CSV and provide relevant media references/metadata. **Given** an authorized scoped export **when** it completes **then** only accessible records are included, timestamps/statuses are explicit, export is audited, and no secrets/internal-only fields leak. | Formula injection, partial export, revoked access, media URL expiry. |
| ANALYTICS-001 | P1 | Display provider performance metrics only where approved API access supports them, with source, freshness and time-window provenance. **Given** metric data is unavailable or stale **when** a report is viewed **then** unavailable/stale is explicit and never represented as zero. | Provider metric definitions and timezone differences. |
| ANALYTICS-002 | P0 | Show delivery reporting from Nexyrium records: committed versus completed, blocked, overdue, waiting, approved, and handoff states with drill-down. **Given** a summary count is selected **when** its list opens **then** totals reconcile to source records under the same filters and permissions. | Plan changes, waived/cancelled items, timezone and definition drift. |
| TIME-001 | P1 | Capture actual or estimated time only when enabled, with source/type clearly labeled. **Given** a team member records time **when** a manager reviews it **then** the value is attributable and is not presented as verified cost or profitability without approved cost inputs. | Corrections, privacy, estimated versus actual, permissions. |
| RETAINER-001 | P1 | Track configured retainer/deliverable allowances and included revision rounds without calculating ungrounded profitability. **Given** plan terms are entered by an authorized user **when** usage is summarized **then** consumed/remaining values link to source records and assumptions are visible. | Contract amendments, overage policy, missing commitment data. |
| ENGAGE-001 | P2 | Provide unified engagement read/reply only where verified and authorized. **Given** provider capability and scopes do not permit an operation **when** user requests it **then** action is unavailable and no data is fabricated. | Privacy, moderation, retention, rate limits. |

### Notifications and governance

| ID | Pri. | Requirement and acceptance criteria | Edge cases / dependency |
|---|---|---|---|
| NOTIF-001 | P1 | Notify authorized recipients about assignments, review requests, decisions, and publication failures. **Given** an event and eligible recipient **when** notification is sent **then** delivery is deduplicated and preferences/tenant scope are honored. | Email vendor, bounce, revoked membership, sensitive previews. |
| GOV-001 | P1 | Support customer data export and deletion workflows with auditable status. **Given** an authorized request **when** processed **then** scope, dependencies, retention/legal holds, and completion evidence are recorded. | Backups, provider copies, legal obligations unresolved. |
| AI-001 | P2 | Any future AI retrieval respects tenant and user permissions and records source/provider metadata. **Given** a user asks for generated assistance **when** context is assembled **then** only permitted data is included and shared model training is off by default. | Provider retention, opt-out, human review and cost. |

## 8. State machines

States below are proposed domain states. Transitions must be authorized, recorded, and validated server-side. A state change does not imply a provider action unless explicitly specified.

### Content item lifecycle

P0 lifecycle: `IDEA → BRIEF_PENDING → INPUTS_PENDING → READY_FOR_PRODUCTION → IN_PRODUCTION → INTERNAL_REVIEW → CLIENT_REVIEW → CHANGES_REQUESTED → IN_PRODUCTION` (revision loop) or `CLIENT_REVIEW → APPROVED → READY_FOR_HANDOFF → HANDED_OFF → PUBLICATION_UNVERIFIED → PUBLISHED_CONFIRMED`.

Exception/terminal states: `BLOCKED`, `REJECTED`, `CANCELLED`, `FAILED_HANDOFF`, `ARCHIVED`. `BLOCKED` has a reason and waiting party and can resume only when dependency is resolved or explicitly waived. P0 does not use an automatic publication state; `PUBLISHED_CONFIRMED` requires an authorized person’s evidence record. P1 may add connector states on a separate publication record. A content-affecting material edit creates a new immutable version; prior approval stays in history but cannot authorize the new version. Optional/mandatory/no client approval is configurable by client/workflow/content class. A configured no-approval path still records its policy and eligible version. Scope and role for reopening, cancellation, and archiving remain product-owner decisions.

### Campaign lifecycle

`PLANNING → ACTIVE → PAUSED → ACTIVE → COMPLETED → ARCHIVED`; `CANCELLED` may be entered from planning/active/paused by an authorized manager. Campaign status summarizes coordination and does not automatically force child content states. A delivery plan defines period, deliverable type, quantity, target dates/cadence and owner. Deliverable instances are individually `PLANNED → IN_PROGRESS → BLOCKED → INTERNAL_REVIEW → CLIENT_REVIEW → APPROVED → COMPLETED`, with `WAIVED`, `CANCELLED`, and `OUT_OF_SCOPE_REVIEW` alternatives. `OVERDUE` is a derived indicator from due date/timezone and non-completed status, not a substitute for underlying workflow state. Completion/report totals must reconcile to source records.

### Asset collection lifecycle

Request: `DRAFT → OPEN → PARTIALLY_RECEIVED → RECEIVED → ACCEPTED`; alternate `REJECTED → OPEN`, `EXPIRED`, `CANCELLED`. Requested item: `REQUESTED → RECEIVED → ACCEPTED` or `REJECTED/NEEDS_REPLACEMENT → RECEIVED`, plus `WAIVED`. An item may be satisfied by a secure upload or an external link, which must be labeled as externally stored and not verified by Nexyrium. Upload success means received, not accepted. Replacing a file preserves prior metadata/history subject to retention policy. Missing required input blocks dependent work and identifies waiting party/owner.

### Revision lifecycle

`IN_PRODUCTION → INTERNAL_REVIEW → CLIENT_REVIEW → CHANGES_REQUESTED → IN_PRODUCTION` repeated as needed; a revision decision references one version, reviewer, timestamp and comment. A revision round is a review cycle recorded against the deliverable/content. Configured included rounds may be displayed; exceeding them creates `OUT_OF_SCOPE_REVIEW` for human agreement and never charges automatically. Editing during an active review invalidates the submitted snapshot and requires explicit resubmission.

### Approval lifecycle

Per exact immutable version and declared destination scope: `NOT_REQUIRED` or `NOT_REQUESTED → REQUESTED → APPROVED | CHANGES_REQUESTED | DECLINED | EXPIRED | REVOKED`. A configured mandatory policy blocks handoff until approval; optional policy allows a permissioned bypass that is recorded; no-approval policy records eligibility without inventing an approval. Decisions are append-only. Every content-affecting edit is treated as material until a product owner defines otherwise: it creates a new version requiring the configured review path. Old approval remains historical and cannot authorize a new version. Revoking an approval blocks handoff/scheduling if it has not occurred; the consequences after handoff are an unresolved incident policy.

### Publication lifecycle

P0 handoff record: `PREPARING → READY_FOR_HANDOFF → HANDED_OFF → PUBLICATION_UNVERIFIED → PUBLISHED_CONFIRMED`, with `CANCELLED` and `FAILED_HANDOFF`. Handoff completion is not provider publication. `PUBLISHED_CONFIRMED` needs a user-attributed URL/reference and timestamp and remains labeled as manually supplied evidence. P1 connector publication record (only after provider verification): `DRAFT → SCHEDULED → QUEUED → IN_PROGRESS → SUCCEEDED`, or `FAILED_RETRYABLE → QUEUED`, `FAILED_FINAL`, `NEEDS_RECONNECT`, `UNKNOWN_RECONCILIATION`, `CANCELLED`. Each attempt has unique idempotency key, timestamps, sanitized response/error, and retry count. Unknown outcomes must be reconciled before retry. Eligibility requires current version approval per policy, provider capability, account access, media validation, and permission. Queue delivery is never publication success.

## 9. Domain model and tenant ownership

See [`DOMAIN_MODEL.md`](DOMAIN_MODEL.md) for the proposed entities, relationships, scoping invariants, and unresolved boundary choices. Core rule: every tenant-owned record has `organization_id`; workspace-scoped records additionally carry `workspace_id`. Parent-child references must be tenant-consistent and enforced with foreign keys/constraints where possible. Provider credentials must never be stored in ordinary logs or returned to clients.

## 10. Integration registry

See [`INTEGRATIONS.md`](INTEGRATIONS.md). Candidate records are explicitly unverified. Classification describes the capability to evaluate, not a claim that an official API supports it. Every API capability requires current official documentation, documented scopes/account eligibility, approval status, test evidence, and dated verification. File import/export and manual handoff are product capabilities and must not be presented as provider API integration.

## 11. Non-functional requirements

Targets not supplied below are marked **TBD before launch** and must be set from pilot workload and risk review.

| ID | Pri. | Requirement | Acceptance / measurement |
|---|---|---|---|
| NFR-SEC-001 | P0 | Enforce server-side tenant/workspace authorization for all protected reads, writes, jobs, exports, and media. | Automated negative tests cover cross-tenant ID guessing, search, bulk APIs, job payloads, and private media. |
| NFR-SEC-002 | P0 | Protect sessions, OAuth credentials, signed links, secrets, and personal data in transit/at rest and in logs. | Security review finds no plaintext credentials in DB/log/client bundle; rotation/revocation procedure documented. |
| NFR-SEC-003 | P0 | Validate uploads and rate-limit auth, invitation, upload, and public-link endpoints. | Boundary and abuse tests pass; limits and file-size/type policy documented before beta. |
| NFR-REL-001 | P0 | Persist consequential transitions and external job intent durably. | Crash/retry tests demonstrate no lost state and idempotent replay behavior. |
| NFR-REL-002 | P0 | Define and test backups, restore, migration-forward/rollback procedures, and incident response. | Restore drill and release checklist completed before customer production data. Recovery targets TBD. |
| NFR-OBS-001 | P0 | Provide structured, redacted logs, error reporting, job/connector health, and actionable alerts. | Correlation across request/job/attempt without logging secrets; alert owner and runbook exist. |
| NFR-PERF-001 | P1 | Meet agreed latency and throughput targets for common screens, search, calendar, uploads, and jobs. | Targets and representative datasets set before beta; measurements included in release evidence. |
| NFR-SCALE-001 | P1 | Avoid unbounded tenant queries and isolate provider throttling/queue work. | Query limits, indexes, per-provider concurrency/backoff, and load-test thresholds documented. |
| NFR-A11Y-001 | P1 | Make core workflows usable by keyboard and assistive technology. | WCAG target/version and test method selected; critical flows reviewed before release. |
| NFR-PRIV-001 | P0 | Minimize collection and define retention, export, deletion, subprocessors, and AI data policy. | Privacy review and customer-facing policy approved before production collection. |
| NFR-COMP-001 | P1 | Support agreed browsers, responsive layouts, and timezones. | Supported browser matrix and date/time behavior specified before release. |
| NFR-MAINT-001 | P0 | Keep domain modules, migrations, connector contracts, and operational docs understandable and versioned. | CI enforces formatting, lint, types, tests, build; exact toolchain chosen in Phase 01. |

## 12. Product analytics and events

Candidate events: `organization_created`, `client_created`, `brief_submitted`, `asset_request_opened`, `asset_received`, `content_submitted_for_review`, `revision_requested`, `content_approved`, `publication_scheduled`, `publication_succeeded`, `publication_failed`, `report_viewed`. Events must use pseudonymous/internal identifiers, respect tenant access, avoid content/token payloads, and have retention/consent rules. Metric definitions (including on-time completion and exclusions) require validation before external reporting.

## 13. Import, export, and migration

Initial imports and exports are P1 candidates, not finalized workflows. Define supported formats, fields, duplicate rules, partial failure semantics, media packaging, permissions, audit records, and deletion behavior before implementation. All import rows must be validated and tenant-scoped; exports must exclude secrets and internal-only data unless explicitly authorized. Historical migration from other products is not specified.

## 14. Dependencies and requirement-to-test traceability

Provider-dependent capabilities are P1/P2 and must remain unavailable until official documentation, account/content eligibility, scopes, required approval, and test evidence are recorded. Manual handoff and manual publication evidence in P0 do not imply provider integration.

The following test IDs are planned traceability references, not existing test files. Phase 01 implementation plans must preserve these mappings and add repository paths when tests are created.

| Requirement IDs | Journey/domain | Planned test cases and observable outcome |
|---|---|---|
| TEN-001–002 | Identity and membership | `TEN-T01`: owner is created once; invite accept/expire/revoke/replay and wrong-scope cases. |
| TEN-003–004, NFR-SEC-001 | Tenant and role access | `TEN-T02`: deny cross-org/workspace reads, writes, search, export, guessed IDs, revoked membership, unauthorized role actions, job and media access. |
| TEN-005, GOV-001 | Audit/governance | `AUD-T01`: consequential action outcomes are attributed and redacted; retention/deletion/export policy gates. |
| OPS-001–003 | Client, brief, brand profile | `OPS-T01`: authorized CRUD, duplicate client handling, scoped contact visibility, brief completeness, profile update attribution. |
| CAMP-001–002, DEL-001–002 | Campaign and commitment | `DEL-T01`: plan generation, duplicate/mid-period changes, source-backed promised/completed/waived/additional-scope totals, timezone boundary. |
| ASSET-001–005 | Asset intake | `ASSET-T01`: requested/received/accepted/rejected/replaced/waived transitions; expired/revoked link, malformed/oversized upload, external-link disclosure, blocker visibility, mobile completion. |
| CONTENT-001–006 | Content and variants | `CONTENT-T01`: parent relationship tenant consistency, destination variant independence, immutable version/hash, concurrent edit, private media access, view/filter consistency, reschedule audit. |
| COLLAB-001, REV-001–007 | Comments and approvals | `REV-T01`: client/internal visibility; exact-version decision; optional/mandatory/no-approval policy; stale/revoked link; edit-after-approval invalidates current authorization; revision-round overflow does not bill; external reviewer has scoped access without an internal seat. |
| TASK-001–004 | Assignment, blockers, dashboard | `TASK-T01`: lost member reassignment; dependency cycle/stale blocker; filtered counts reconcile to authorized source rows; no implied labor cost. |
| PUB-004–005, DATA-002 | P0 handoff/export | `HANDOFF-T01`: package references approved version; handoff is not published; evidence is actor/timestamp-attributed; CSV scope, formula safety, audit, revoked access. |
| INT-001–002, PUB-001–003, PUB-006 | P1 connector/scheduler | `CONNECTOR-T01`: capability gate, OAuth state and scope, disconnect, schedule eligibility, duplicate delivery, rate limits, unknown result reconciliation and reconnect. Provider contract tests require approved sandbox/test account. |
| DATA-001–002, ANALYTICS-002 | Imports and internal delivery reporting | `REPORT-T01`: import errors/duplicates/partial result; delivery totals reconcile under same filters, timezone, permissions and plan changes. |
| ANALYTICS-001 | P1 provider metrics | `METRIC-T01`: source/window/freshness shown; unavailable is not zero; permissions and stale responses respected. |
| TIME-001, RETAINER-001 | P1 operations | `OPSFIN-T01`: estimated/actual provenance, corrections, allowance arithmetic, no profitability claim without approved real inputs. |
| ENGAGE-001 | P2 engagement | `ENGAGE-T01`: unavailable scope/capability denies read/reply; retention and moderation policies enforced. |
| NOTIF-001 | Notification | `NOTIF-T01`: deduplication, recipient access recheck, revoked membership, bounce/provider failure, sensitive data redaction. |
| AI-001 | P2 AI | `AI-T01`: retrieval authorization and tenant isolation, source/provider metadata, no shared training by default, consequential action requires configured approval. |
| NFR-SEC-002–003 | Secrets and abuse controls | `SEC-T01`: token/session/link redaction, upload boundary validation, rate-limit behavior, credential revoke/rotation. |
| NFR-REL-001–002 | Reliability/recovery | `REL-T01`: crash/replay/outbox duplicate, migration failure/forward fix, backup restore and recovery evidence. |
| NFR-OBS-001 | Operations | `OBS-T01`: correlate request/job/attempt without secrets; actionable alert and runbook. |
| NFR-PERF-001, NFR-SCALE-001 | Performance/scale | `PERF-T01`: measured calendar/search/upload/job workload with agreed thresholds, bounded tenant queries and provider isolation. |
| NFR-A11Y-001, NFR-COMP-001 | Accessibility/compatibility | `UX-T01`: keyboard/assistive-tech review, browser matrix, responsive/timezone scenarios against approved target. |
| NFR-PRIV-001, NFR-MAINT-001 | Privacy/maintainability | `GOV-T02`: retention/export/deletion policy review; CI toolchain and module/migration documentation gates. |

Acceptance criteria define intended outcomes. No tests have been implemented or run.

## 15. Customer validation and open questions

The synthesis [`Nexyrium_Social_Customer_Validation_Synthesis_and_MVP_Decisions_v1.0 (2).md`](Nexyrium_Social_Customer_Validation_Synthesis_and_MVP_Decisions_v1.0%20(2).md) explicitly identifies its ten customer profiles as fictional simulations. Simulated names, locations, account/team counts, costs, hours, willingness-to-pay ranges, ratings, quotes, savings, and impact calculations are not interviews, market measurements, testimonials, validated prices, leads, ROI, or purchase intent. Public practitioner discussions cited there are separate anecdotes and do not establish prevalence or market size. The synthesis reports no interviews, product tests, or purchase commitments. Nexyrium is the first internal design partner, but its workflow audit is pending; it is not a substitute for external customer validation. Real internal workflow findings and external market validation both remain pending.

Use fictional profiles only as scenario prompts. Do not enter them as prospects or present any simulated number/quote/rating as real evidence. Proposed interview thresholds and segment ranges are hypotheses, not success evidence. The following remain open and must not be treated as established product facts:

1. Which buyer and team size have the most urgent, budgeted problem?
2. Does the proposed P0 workflow from client commitment through approved ready-to-publish content solve a repeated, costly problem?
3. Which current tools and workarounds must be supported/imported?
4. Which destinations are necessary for handoff now and which API connectors merit P1 research?
5. Do clients require named accounts, scoped links, or both for review?
6. What are the real approval, revision, retainer, and reporting workflows?
7. What pricing, seat, workspace, storage, and usage model fits buyer behavior?
8. What retention, data residency, privacy, and contractual controls are required?
9. Which accessibility, browser, and localization expectations apply?
10. What constitutes on-time completion, handoff, and publication-confirmed evidence for product metrics?

Phase 00 is **requirements-reconciled but not validated**. The Nexyrium internal design-partner audit and independent external validation are both pending. P0/P1/P2 are proposed product-owner scope decisions, not customer-validated demand. Exit criteria remain open until evidence from both tracks and product-owner approval are recorded.

### Proposed real validation programme (not results)

The synthesis proposes recruiting agency owners, social/account managers, designers/video producers, and client-side reviewers; including micro-agencies and at least one satisfied-incumbent control; observing recent completed campaigns; testing a prototype without coaching; and offering a reversible pilot. Its suggested interview/pilot thresholds are decision gates to evaluate, not achieved results. Every future record must be labeled `planned`, `completed`, `no_show`, or `declined` and distinguish `problem_observed`, `solution_usability_tested`, `pilot_value_measured`, and `paid_commitment_obtained`.

Pricing must be tested with a concrete bundle after qualified buyers have experienced the workflow. Existing simulated willingness-to-pay bands and impact calculations must not be copied into plan pricing, sales collateral, a customer CRM, or a savings/ROI claim.
