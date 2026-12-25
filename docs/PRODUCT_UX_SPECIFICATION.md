# Product UX specification — Nexyrium Social

**Status:** Proposed UX specification for product-owner review; not implementation-ready until listed decisions are resolved.  
**Authority:** `docs/PRD.md` is authoritative for functional requirements and P0/P1/P2. `docs/USER_ROLES_AND_INFORMATION_ARCHITECTURE.md` supplies proposed user-profile mappings and boundaries. This document does not change either source’s priorities or approve Phase 01.  
**Evidence:** Real Nexyrium workflow audit and independent external agency validation remain pending. This specification does not claim validated customer behavior.

## UX conventions used below

- **P0/P1/P2** labels repeat PRD scope; a screen may contain a P0 surface and clearly separated P1 area. A listed screen is not permission to implement deferred scope.
- Permission checks are server-enforced. Navigation visibility is only a usability aid. `Denied` means the user receives a safe explanation without revealing restricted record existence.
- Unless a screen says otherwise, **Loading** uses a skeleton preserving the page layout; **Empty** explains the next permitted action; **Error** preserves safe user input and provides retry/back where possible; **Denied** shows a generic access message and a safe route back.
- Destructive or consequential actions require confirmation when they affect membership/access, delete/archive records, cancel commitments, revoke links, replace approved media/version, disconnect an account, or discard unsaved edits. Ordinary navigation, opening a record, filters, and draft autosave do not require confirmation.
- Status labels must distinguish source state from derived state: `overdue` is derived; `handed off` is not `published`; unavailable metrics are not zero; an approval applies only to the presented immutable version.

## 1. Product navigation

### Main agency navigation

1. **Home** — role-scoped My Work, owner delivery overview, blockers, approvals and due work.
2. **Clients** — client list and client workspace contexts.
3. **Content** — calendar, list/board, content detail, internal review queue.
4. **Publishing** — P0 handoff packages and manual evidence; P1 connections, schedules and attempts only after provider verification.
5. **Reports** — P0 internal delivery reporting; P1 provider analytics where authorized and verified.
6. **Team** — membership/settings at P0; capacity/workload views at P1.
7. **Settings** — organization/workspace settings, members and roles, integrations, billing according to separate capabilities.

Items may be hidden or disabled based on access, but direct server requests still require authorization. The navigation does not imply the existence of broad social inbox, listening, AI, or unverified integrations.

### Client workspace navigation

Within an authorized client context: **Overview**, **Brand profile**, **Delivery plan**, **Campaigns**, **Content/calendar**, **Assets and input requests**, **Tasks**, **Reviews**, **Reports** (only when shared/authorized), and **Activity**. Internal team views may expose internal comments and operational context; client portal views never inherit this menu wholesale.

### Client portal navigation

Portal is a separate constrained surface: **Home / requests**, **Deliverables**, **Content to review**, **Shared files**, and **Help/contact**. Show only resources explicitly shared with the identity/link grant. Approve/request changes actions appear only for an approver grant and active exact-version review request. A viewer sees read-only status. Portal users do not see agency navigation, team, billing, internal notes, unshared variants, other clients, provider credentials, or internal audit.

### Context switching

- A top-level switcher selects an organization and an authorized operational workspace. The currently selected context is always visible in the header.
- Selecting a client context does not change tenant identity or grant additional access. Keep workspace and client context distinct in labels until their cardinality is decided.
- After switching, clear or revalidate search results, filters, cached counts, open records, and notification badges against the new scope. Never show stale prior-tenant data while new data loads.
- If a deep link points to another authorized context, offer “Switch context” and then re-fetch. If unauthorized, deny without disclosing whether the target exists.
- Client portal links open in the portal surface and do not silently switch an agency user into a client identity.

### Breadcrumbs, search, and notifications

- Breadcrumbs show the visible hierarchy (Organization / operational workspace / Client / Campaign or Deliverable / Content). Each segment is a link only if the user has access. On narrow screens, collapse ancestors to a menu while retaining the current record label.
- Global search is a **proposed UX capability**. Results are tenant-, workspace-, client-, and role-filtered; search excerpts must not reveal internal comments or unshared portal content. No PRD requirement yet defines global search behavior or indexing.
- Notifications are a **proposed UX surface** for P1 `NOTIF-001`: assignments, review requests/decisions, and publication failures. They re-check current access at open time and link only to authorized resources. Do not put sensitive client content in push/email previews by default. Preference, unread, retention, and delivery-channel behavior remain open.

### Mobile navigation

- Agency: compact top bar with organization/context switcher and inbox indicator; bottom/tab or drawer navigation for Home, Clients, Content, Publishing, Reports. Keep Team/Settings in the menu. Final pattern is a design proposal pending usability testing.
- Client workspace: client name and context stay visible; use a compact tab strip or menu for Overview, Content, Inputs and Reviews.
- Client portal: mobile-first single-column flow with clear request/review progress, prominent primary action and no hover-only affordance. Preserve approver/viewer distinction.
- Content calendar: default to agenda/list on narrow viewport; offer day/week navigation and filters in a sheet. Do not squeeze a desktop month grid into an unreadable width.

## 2–3. Screen inventory and detailed specifications

The following 20 screen specs each state purpose, roles, goals, entry points, displayed information, layout, primary/secondary actions, destinations, required data, permissions, dependencies, loading/empty/error/denied behavior, and PRD acceptance traceability. “Proposed” interaction details are UX decisions, not new approved product requirements.

### 1. Agency dashboard — P0 delivery overview; P1 extensions

- **Purpose / roles / goals:** Agency owner, agency admin, account manager, social media manager, analyst. Understand what is promised, due, blocked, awaiting input/review, approved, or ready for handoff and reach its source records.
- **Entry:** Sign-in, Home, breadcrumb root, notification deep link. **Display/layout:** Context header and period filter; summary cards; “My work”; blockers/waiting by party; due/overdue deliverables; recent activity. P1 may add capacity/provider health tiles with labels.
- **Actions:** Primary open a summary/list and reassign or open a blocker when permitted. Secondary filter period/client/owner, export permitted report, open notification. **Destinations:** Client overview, task view, content detail, review queue, delivery report.
- **Data/permissions/dependencies:** Delivery plans/instances, content/task states, owners, due dates, access scope; server-side aggregation and permission-aware drill-down. P1 metrics must not appear as P0 results.
- **States:** Loading—summary and rows skeleton. Empty—no clients or no work in selected period, with create-client/adjust-filter action if allowed. Error—retain filters, retry aggregation. Denied—safe return to an authorized home. **Trace:** DEL-001–002, TASK-002–003, ANALYTICS-002, TEN-003–004, NFR-SEC-001.

### 2. Client list — P0

- **Purpose / roles / goals:** Owner, admin, agency/account manager; find and open an authorized client or create one.
- **Entry:** Clients nav, dashboard link, breadcrumb. **Display/layout:** Search/filter bar; table/list with client name, status, owner, active plan/campaign indicators and next due item; create action.
- **Actions:** Primary open client or create client. Secondary filter/archive (if authorized), assign owner, open export where permitted. **Destinations:** Client overview, create-client flow, team member picker.
- **Data/permissions/dependencies:** Client, membership/assignment, brand summary, delivery summary; TEN/OPS and scope-filtered search. Search is proposed; if no search implementation, filters/list still require authorization.
- **States:** Loading—list skeleton. Empty—no clients with create action for authorized roles. Error—retry and preserve query. Denied—return to Home. **Trace:** OPS-001, TEN-003–004, TASK-003.

### 3. Client workspace overview — P0

- **Purpose / roles / goals:** Agency roles and explicitly shared client portal users; understand the client’s current delivery state.
- **Entry:** Client list, dashboard, breadcrumb, portal shared link. **Display/layout:** Client identity/owner; period summary; briefs/input blockers; active campaigns; due deliverables; content waiting states; recent activity. Agency-only internal area and portal-safe summary are distinct.
- **Actions:** Primary open a blocked/due deliverable or create/update permitted work. Secondary open brand profile, delivery plan, campaign, assets, report. **Destinations:** Brand, plan, campaign, content, tasks, report, portal review.
- **Data/permissions/dependencies:** Client, workspace membership, shared-resource grants, delivery/content records, status rules. No internal notes in portal projection.
- **States:** Loading—section skeletons. Empty—client exists with no plan/work; role-appropriate next action. Error—sections fail visibly and independently where safe. Denied—generic access message. **Trace:** OPS-001–003, CAMP-001–002, DEL-001–002, TASK-003, ANALYTICS-002, TEN-003–004.

### 4. Client brand profile — P0

- **Purpose / roles / goals:** Assigned agency roles maintain and consult brand guidance and contacts.
- **Entry:** Client overview, client nav. **Display/layout:** Brand identity and guidance; voice/constraints; contacts/approvers; last-updated and activity. Do not invent mandatory profile fields beyond the brief/brand data approved by product.
- **Actions:** Primary edit/save. Secondary add/update contact, view history. **Destinations:** Client overview, brief, content detail.
- **Data/permissions/dependencies:** BrandProfile, ClientContact, organization/client scope, OPS-003. Client visibility of profile fields requires policy; client users see only explicitly shared fields.
- **States:** Loading—profile skeleton. Empty—explain profile is not set; authorized edit CTA. Error—preserve unsaved input, retry. Denied—safe return. **Trace:** OPS-001, OPS-003, TEN-003–004, NFR-PRIV-001.

### 5. Monthly delivery plan — P0

- **Purpose / roles / goals:** Owner/admin/account manager create or inspect promised deliverables and source-backed counts.
- **Entry:** Client overview, Delivery plans nav, period card. **Display/layout:** Client/period header; definitions/types, quantity, dates/cadence, owner; instance list; committed/completed/waived/cancelled/additional-scope totals.
- **Actions:** Primary create plan or add/adjust deliverable instances. Secondary assign owner, change dates, waive/cancel, open linked content, export. Confirm changes to commitment, waive/cancel, or archive; show reason/history. **Destinations:** Deliverable detail, campaign, task, content, report.
- **Data/permissions/dependencies:** DeliveryPlan, DeliverableDefinition/Instance, actor grants; no profitability or inferred pricing. Mid-period amendment semantics unresolved.
- **States:** Loading—plan/instance skeleton. Empty—no plan for period; create if permitted. Error—preserve draft, report field or save failure. Denied—read-only/denied based on capability. **Trace:** DEL-001–002, TEN-003–004, DATA-002, ANALYTICS-002.

### 6. Campaign management — P0

- **Purpose / roles / goals:** Assigned agency users coordinate a campaign’s dates, owners, deliverables, content and blockers.
- **Entry:** Client overview, campaign list, calendar item. **Display/layout:** Campaign header/status/dates; brief summary; deliverables/content; dependencies; activity.
- **Actions:** Primary create/edit campaign and attach scoped deliverables/content. Secondary pause/resume/cancel/archive (confirmation), change owner/dates, open item. **Destinations:** Brief, delivery plan, content, task, client overview.
- **Data/permissions/dependencies:** Client/workspace-consistent Campaign, delivery records, timezone and audit. Campaign may not cross scopes unless policy permits.
- **States:** Loading—header and list skeleton. Empty—campaign has no deliverables/content, with add action if permitted. Error—retry section/save. Denied—safe return. **Trace:** CAMP-001–002, DEL-001–002, CONTENT-001, TEN-003–004.

### 7. Content calendar — P0

- **Purpose / roles / goals:** Agency roles plan and inspect content dates and state across authorized clients.
- **Entry:** Content nav, dashboard, client workspace. **Display/layout:** Calendar/list/board mode; date range; client/owner/campaign/format/status filters; card includes title, destination variant, owner, due/schedule, state and blocked marker.
- **Actions:** Primary open item; create content; reschedule via explicit action. Secondary change view, filter, assign owner, open delivery parent. Drag/reschedule requires permission and creates activity; confirmation only when it materially changes an approved/handoff item, with review/reapproval behavior shown.
- **Data/permissions/dependencies:** ContentItem/Variant, deliverable, task, timezone and authorization. Same records and status across views.
- **States:** Loading—current view skeleton. Empty—no items in range vs no content at all are distinguished. Error—preserve range/filter, retry. Denied—omit restricted records without exposing count; page denial if scope itself is inaccessible. **Trace:** CONTENT-001–006, DEL-001–002, TASK-003, TEN-003–004, NFR-COMP-001.

### 8. Content detail/editor — P0

- **Purpose / roles / goals:** Strategist, designer/editor, account manager, reviewer, social media manager work on parent content and destination variants.
- **Entry:** Calendar/list/board, deliverable, task, review queue. **Display/layout:** Parent/client/deliverable context; brief and dependencies; variant tabs; editor/preview; media; owner/dates; version history; comments; review/handoff status.
- **Actions:** Primary save draft/create version, attach media, assign, submit for review. Secondary compare versions, reschedule, comment, share exact version. Material edit after approval visibly creates unapproved version. Confirm destructive replacement/discard.
- **Data/permissions/dependencies:** ContentItem, Variant, Version/hash, MediaAsset, task/dependencies, approval policy; tenant checks and optimistic concurrency. Supported preview formats depend on actual browser/file support; fallback to safe download/link where allowed.
- **States:** Loading—editor shell and saved snapshot skeleton. Empty—new draft prompt and required brief/inputs. Error—retain local text, show save/retry/conflict recovery; never silently overwrite concurrent version. Denied—safe non-disclosing page. **Trace:** CONTENT-001–006, ASSET-002/004, TASK-001–002, REV-001–005, TEN-003–004.

### 9. Asset library — P0

- **Purpose / roles / goals:** Assigned team members locate, upload, accept/reject and attach authorized assets/input submissions.
- **Entry:** Client workspace, content editor, input request, Assets nav. **Display/layout:** Scoped asset list/grid; source (uploaded/external link), type, status, client/campaign/content association, owner/date; filters.
- **Actions:** Primary upload or open item; secondary attach, copy permitted link, mark accepted/rejected/needs replacement/waived. Confirm delete/revoke; do not imply remote-link access is verified.
- **Data/permissions/dependencies:** MediaAsset, InputRequest/Submission, object storage binding or external URL metadata, upload validation and signed access. File size/type limits TBD.
- **States:** Loading—grid/list skeleton. Empty—upload/request message based on role. Error—resume/retry supported upload or explain failed link; preserve metadata. Denied—do not reveal object existence. **Trace:** ASSET-001–005, CONTENT-004, TEN-003–004, NFR-SEC-002–003.

### 10. Task and assignment view — P0 core, P1 workload

- **Purpose / roles / goals:** Team members see assigned work; managers assign owners/dates and resolve dependencies.
- **Entry:** My Work, client/campaign/content detail, dashboard. **Display/layout:** Task list/board; owner, due date, parent deliverable/content, dependency, waiting party, blocked reason, status. P1 capacity rollup is a separate labeled enhancement.
- **Actions:** Primary complete/update task or assign/reassign. Secondary set dependency/blocker/reason, change date, open parent. Confirm reassignment only if policy requires; never silently delete work when membership is revoked.
- **Data/permissions/dependencies:** Task, Assignment, TaskDependency, organization/workspace membership, due timezone and audit.
- **States:** Loading—rows/cards skeleton. Empty—no assigned work vs filtered-empty. Error—retain edits and retry. Denied—safe parent route. **Trace:** TASK-001–004, DEL-001–002, TEN-003–004; P1 NFR-SCALE-001 for workload scale.

### 11. Internal review queue — P0

- **Purpose / roles / goals:** Authorized internal reviewers triage versions awaiting review and provide a decision.
- **Entry:** Home approvals, Content nav, notification. **Display/layout:** Queue grouped by due/age/client; item summary, version ID, variant, owner, due date, change summary, client visibility and current policy.
- **Actions:** Primary open review and approve/request changes. Secondary assign/reassign reviewer, comment, inspect prior version/history. Decision confirmation required when it is consequential; self-review behavior is unresolved.
- **Data/permissions/dependencies:** ReviewRequest, immutable Version/hash, comments, review grant, policy. Decision disabled if version changed since queue load; refresh is required.
- **States:** Loading—queue skeleton. Empty—no pending items with scope/date filter hint. Error—retry and preserve queue filters; stale decision shows conflict and reload. Denied—generic access message. **Trace:** REV-001, REV-003–005, COLLAB-001, TEN-003–004.

### 12. Client approval and review screen — P0

- **Purpose / roles / goals:** Client approver decides on the exact shared version; viewer inspects only shared material.
- **Entry:** Scoped portal link, portal dashboard item. **Display/layout:** Client/content identity; version/hash or visible version label; media preview; copy; relevant brief context; client-visible comments; decision history and policy state.
- **Actions:** Approver: approve or request changes with required/optional comment policy. Viewer: read and open permitted links only. Confirm approval/decline where configured; repeat submission is idempotent or shown as already recorded.
- **Data/permissions/dependencies:** ReviewerLink or named portal identity, exact version, approval policy snapshot, shared fields/assets. No internal notes/other variants. Link status/expiry must be checked on every action.
- **States:** Loading—review shell and media placeholder. Empty—no active shared request with portal home link. Error—retry media or action; never imply a failed decision saved. Denied—expired/revoked/wrong-version message without resource leakage. **Trace:** REV-002–007, ASSET-001/005, COLLAB-001, TEN-003–004, NFR-SEC-002–003.

### 13. Publishing centre — P0 handoff; P1 connector states

- **Purpose / roles / goals:** Social media manager prepares handoff and distinguishes it from provider-confirmed publication.
- **Entry:** Publishing nav, approved content detail. **Display/layout:** Handoff-ready queue; destination; exact approved version; planned time; copy/assets/links/hashtags/platform notes; handoff/evidence state. Separate P1 connector pane visually and by status.
- **Actions:** P0 prepare package, mark handed off, record manual evidence. P1 schedule/retry/reconcile only if connector is verified and enabled. Confirm cancellation, evidence correction, or connector retry that could duplicate external action.
- **Data/permissions/dependencies:** PublishingHandoff, ManualPublicationEvidence; P1 Connection/Capability/PublicationAttempt. P0 labels never claim automatic publication.
- **States:** Loading—queue skeleton. Empty—no eligible items; explain approval/inputs blockers. Error—retain package draft; unknown external result leads to reconciliation, not blind retry. Denied—no access to package or provider details. **Trace:** PUB-001–006, REV-003–004, INT-001–002, TEN-003–004, NFR-REL-001.

### 14. Social account connections — P1

- **Purpose / roles / goals:** Authorized connector admins inspect verified connection state and reauthorization needs.
- **Entry:** Settings/Integrations or Publishing centre. **Display/layout:** Provider/account identity, status, verified capabilities, granted scopes summary, last checked, affected queued work; secrets never shown.
- **Actions:** Connect/reconnect, disconnect, inspect capability evidence. Confirm disconnect/revoke; OAuth occurs only after provider and app decision. No provider appears “supported” without evidence.
- **Data/permissions/dependencies:** SocialConnection, DestinationCapability, OAuth state, secret reference, official provider approval/test evidence. External credentials and apps are unresolved.
- **States:** Loading—connection list skeleton. Empty—no account connected and candidate status clear. Error—provider failure/retry guidance; do not expose tokens. Denied—no connection enumeration. **Trace:** INT-001–002, PUB-006, TEN-003–004, NFR-SEC-002, NFR-OBS-001.

### 15. Analytics dashboard — P1 provider metrics; P0 delivery figures live on Agency dashboard

- **Purpose / roles / goals:** Analyst/authorized manager inspects provider metrics only when data is available and permitted.
- **Entry:** Reports nav or client report. **Display/layout:** Metric source/account, metric definition, time window, fetched/freshness time, trend/chart and unavailable state. No inferred zero or unsupported metric.
- **Actions:** Select time range/account, refresh where supported, export if authorized. Secondary open source publication/content record. **Destinations:** Content, connection detail, client report.
- **Data/permissions/dependencies:** Verified API capability, MetricsSnapshot, provider scopes, normalized definitions and freshness. P1 only; no broad analytics commitment in P0.
- **States:** Loading—chart/data skeleton with source context. Empty—no authorized metrics or no provider data, explicitly distinguished. Error—show last successful fetch and retry if safe. Denied—no account/metric details. **Trace:** ANALYTICS-001, INT-001–002, TEN-003–004, NFR-PRIV-001.

### 16. Client reporting — P0 delivery report; P1 provider metrics optional

- **Purpose / roles / goals:** Agency roles create/inspect a client-safe report of commitments, completion and delivery state.
- **Entry:** Client overview, Reports nav, monthly plan. **Display/layout:** Client/period header; committed vs completed; waived/cancelled/additional-scope definitions; blocked/overdue/awaiting/review/handoff statuses; source-linked details. Provider metric section is hidden/unavailable unless P1 conditions hold.
- **Actions:** Primary view/export CSV. Secondary change period/filter, drill down. Confirm sharing/export if client-visible; an export must not include internal-only comments or restricted fields.
- **Data/permissions/dependencies:** DeliveryPlan/Instances and source records; report definition, filters, data freshness. No profit calculation from estimates.
- **States:** Loading—totals and breakdown skeleton. Empty—no plan/activity in selected period. Error—show export/report generation failure and retry; preserve filter. Denied—generic denial. **Trace:** ANALYTICS-002, DATA-002, GOV-001, DEL-001–002, TEN-003–004; P1 ANALYTICS-001.

### 17. Team and workload — P0 team access; P1 capacity

- **Purpose / roles / goals:** Owner/admin manage membership; P1 managers inspect assignments/capacity.
- **Entry:** Team nav/settings, task assignment. **Display/layout:** Member status, role/capability summary, workspace/client assignments; P1 date-range workload from tasks with source links. Avoid employee scoring or ungrounded utilization claims.
- **Actions:** Invite, change role/scope, deactivate/revoke membership; P1 filter workload/reassign tasks. Confirm access removal/role downgrade and explain affected work.
- **Data/permissions/dependencies:** User, OrganizationMember, WorkspaceMember, grants, tasks. Identity provider, custom roles, seat terms remain unresolved.
- **States:** Loading—member/workload skeleton. Empty—no members (owner invite CTA) or no assigned work. Error—retry and do not lose invitation/role form. Denied—no member enumeration. **Trace:** TEN-001–004, TASK-001/004, NFR-SEC-001; P1 NFR-SCALE-001.

### 18. Settings and integrations — P0 settings; P1 connectors

- **Purpose / roles / goals:** Authorized owners/admins configure organization/workspace settings; separately granted users manage connector settings.
- **Entry:** Settings nav, connection alert. **Display/layout:** Sections for organization/workspace, roles, security, integrations, data controls, billing. Integrations show candidate/verified status and exact enabled capability, never generic green check without evidence.
- **Actions:** Edit scoped settings, invite/manage users, initiate supported provider connection, export/deletion request, billing action only with `B`. Confirm changes to security/access, account disconnect and destructive data operations.
- **Data/permissions/dependencies:** Tenant settings, grants, connector records, billing provider (unselected), GOV-001 and unresolved ADRs. Must not expose provider secrets.
- **States:** Loading—section skeleton. Empty—no optional integrations with research/status note. Error—retain safe form input; provider failures are recoverable. Denied—hide restricted section details and offer safe return. **Trace:** TEN-001–005, INT-001–002, GOV-001, NFR-SEC-002, NFR-PRIV-001.

### 19. Client portal dashboard — P0

- **Purpose / roles / goals:** Client approver/viewer sees requests and explicitly shared work needing their attention.
- **Entry:** Named portal sign-in/invite or scoped link. **Display/layout:** Client identity/context; pending input requests; content awaiting review (approver only); deliverable status; shared recent activity and help/contact route.
- **Actions:** Open input request/content review; submit only when granted; viewer opens read-only items. No organization switch or agency admin actions.
- **Data/permissions/dependencies:** PortalPrincipal or ReviewerLink grants, shared resources, client-safe status projection. Identity/link choice remains unresolved.
- **States:** Loading—portal shell skeleton. Empty—no shared items; explain next action/contact path. Error—retry while preserving portal context. Denied—expired/revoked access explanation without client enumeration. **Trace:** ASSET-001/005, REV-002/006–007, TEN-003–004, NFR-SEC-002–003.

### 20. Client portal content review — P0

- **Purpose / roles / goals:** Approver reviews exact shared version; viewer reads it without approval action.
- **Entry:** Portal dashboard, direct review link. **Display/layout:** Version identity and date; responsive creative preview; copy/variant details; client-visible feedback; approve/request-changes controls only with grant; link/session validity.
- **Actions:** Approve/request changes for exact version; viewer read-only. Confirmation and clear success receipt with version identifier. Do not offer post-edit in portal; requested changes create an agency work item/state.
- **Data/permissions/dependencies:** Version/hash, ReviewerLink/share grant, policy, media access and audit. Video preview is best-effort within supported browser formats; unsupported media gets safe download/external authorized link or a clear fallback. Timecoded video review is P2 and not implied.
- **States:** Loading—content shell and preview placeholder. Empty—no active version. Error—media can fail independently; decision submission failure remains retryable and says whether saved status is unknown. Denied—invalid/expired/revoked/wrong-version route; no leakage. **Trace:** REV-001–007, COLLAB-001, ASSET-005, TEN-003–004, NFR-A11Y-001, NFR-COMP-001.

## 4. Core user journeys

Journeys below are proposed interactions derived from P0/P1 requirements. Each write re-checks tenant and action permission. If a role cannot perform a step, show a safe request/hand-off path rather than silently granting access.

### Creating a client — P0

1. Owner/admin/account manager opens Clients and chooses **Create client** if granted.
2. Form validates required identity fields, duplicate warning, and selected organization/workspace scope.
3. Save creates the client and activity entry; user lands on client overview.
4. If save fails, keep entered values and expose field/server error; no partial client should appear as created.
5. Add contacts/workspace assignments as separate permissioned actions.
6. Trace: OPS-001, TEN-003–005.

### Configuring the client brand — P0

1. Open Brand profile; show current version/updated-by information.
2. Edit brand guidance/contact data permitted to that actor; validate required fields and field visibility.
3. Save shows changed fields and audit entry. On concurrent edit, reload/compare instead of overwriting.
4. Portal only displays fields explicitly marked shareable; internal profile data remains hidden.
5. Trace: OPS-003, TEN-003–005, NFR-PRIV-001.

### Creating a monthly delivery plan — P0

1. From client overview select period and **Create delivery plan**.
2. Add deliverable definitions, quantities, target dates/cadence, and owners; inline totals preview source-backed instances.
3. Validate duplicate active period, timezone, missing owner/date, and permission to change commitments.
4. Confirm creation; show plan and generated deliverable instances. Amendments preserve old values and reason.
5. Trace: DEL-001–002, TEN-004–005.

### Importing client assets — P0

1. Open an input request or Asset library and select upload or external link.
2. Validate file type/size and request scope before upload. Explain that external links remain under the source provider’s access policy.
3. Show upload progress and cancel/retry/resume if supported; successful transfer becomes received, not accepted.
4. Authorized reviewer accepts/rejects/requests replacement/waives with reason. Required missing input appears as blocker.
5. Trace: ASSET-001–005, CONTENT-004, TEN-003, NFR-SEC-003.

### Creating and assigning content — P0

1. Start from deliverable/campaign or Content calendar; preserve parent context.
2. Create a parent item and destination variants; validate scoped parents and required brief/input readiness.
3. Set owner, due date, dependencies, planned time and format; save draft.
4. Calendar/list/board reflect the same record. Assignment notification is P1 `NOTIF-001`; P0 UI state remains available without it.
5. Trace: CONTENT-001–006, TASK-001–003, DEL-001.

### Internal creative review — P0

1. Creator submits a version; the system freezes snapshot/hash and captures applicable reviewer/policy.
2. Reviewer opens queue item and sees changes, brief, media, version, and authorized comments.
3. Reviewer approves or requests changes with a reason/comment; stale snapshot blocks decision and prompts refresh.
4. Request changes returns work to production and creates revision history; approval advances only that exact version.
5. Trace: CONTENT-003, REV-001, REV-003, REV-005, COLLAB-001.

### Sending content for client approval — P0

1. Account manager opens the exact current version and checks policy (mandatory/optional/not required).
2. Choose **Request client review** and recipient/grant, deadline if configured, and client-visible context.
3. Preview portal projection; explicitly exclude internal notes/comments/variants.
4. Send/share the scoped version and show status. Link expiry/revocation and notification channel are governed by unresolved policy.
5. Trace: REV-002, REV-004, REV-006–007, NOTIF-001 (P1), NFR-SEC-002.

### Client requests revisions — P0

1. Client approver opens active version and selects **Request changes**.
2. Form captures required feedback under the configured decision policy; prevents duplicate action or wrong-version submission.
3. Save appends decision tied to version and actor/time; client sees receipt.
4. Agency sees changes requested and comment with the correct visibility; account manager coordinates, creator produces next version.
5. Revision round increments according to configured rule; exceeding included rounds prompts human scope review and never auto-bills.
6. Trace: REV-002–006, COLLAB-001, REV-005.

### Client approves a specific version — P0

1. Approver verifies client, content, destination, and displayed version before decision.
2. Select **Approve** and confirm if configured; submit exact version/hash and policy snapshot.
3. Show receipt with version and timestamp; retry handling must avoid duplicate decisions.
4. Any later material edit creates a new version and follows the configured review path; previous decision remains history only.
5. Trace: REV-002–004, REV-006–007, CONTENT-003.

### Scheduling or manually handing off publication — P0/P1 split

1. P0 social media manager selects an eligible approved version and destination.
2. Review package (asset, copy, links, hashtags, planned date/time, notes) and confirm **Prepare handoff**.
3. Mark `handed_off`; UI states publication is external and unverified. P0 must not show a provider scheduler as generally available.
4. P1 only: if verified connector is enabled, authorized user schedules exact version; display provider/account capability and time zone before confirmation.
5. Trace: PUB-001 (P1), PUB-004 (P0), REV-003–004, INT-001–002 (P1).

### Recording publication evidence — P0

1. Authorized user opens the handoff record and selects **Add publication evidence**.
2. Enter reference/URL, timestamp, and optional note; validate URL shape and require user attestation. Do not claim independent provider verification.
3. Confirm save; append actor/time and correction history; status becomes `publication_unverified` or `published_confirmed` only according to the PRD’s manual evidence rule.
4. If the record is corrected, preserve prior evidence and show the latest state.
5. Trace: PUB-005, TEN-005, NFR-OBS-001.

### Collecting analytics — P1

1. Analyst selects an authorized connected account/content and time window.
2. System checks current capability/scopes and reads only available provider metrics.
3. Display source, metric definition, fetched time and unavailable/stale state; never coerce missing into zero.
4. Retry refresh only where provider policy allows; failed collection keeps last successful snapshot clearly dated.
5. Trace: INT-001–002, ANALYTICS-001, TEN-003, NFR-PRIV-001.

### Generating a monthly client report — P0 delivery report

1. Authorized account manager/analyst selects client and period.
2. Review commitment definitions and filters; derive totals from deliverable/content source records.
3. Inspect drill-down and exclude internal-only fields/comments.
4. Generate/export CSV; show completion and audit event. If generation fails, preserve period/filter and retry.
5. P1 provider metrics appear only as a separate section with provenance.
6. Trace: ANALYTICS-002, DATA-002, TEN-003–005; P1 ANALYTICS-001.

## 5. Visual workflows

### Main agency navigation

```mermaid
flowchart TD
  S[Sign in] --> C[Choose authorized organization / workspace]
  C --> H[Agency home]
  H --> CL[Clients]
  H --> CO[Content]
  H --> PU[Publishing]
  H --> RE[Reports]
  H --> TE[Team]
  H --> SE[Settings]
  CL --> CW[Client context]
  CW --> BP[Brand profile]
  CW --> DP[Delivery plan]
  CW --> CA[Campaigns]
  CW --> AS[Inputs and assets]
  CW --> CT[Content and tasks]
  CO --> CAL[Calendar / list / board]
  CO --> RQ[Internal review queue]
  CT --> CD[Content detail / versions]
  CD --> HR[Handoff and review status]
  PU --> PH[P0 manual handoff]
  PU -. P1 only when verified .-> SC[Connections / schedules / attempts]
  RE --> DR[P0 delivery report]
  RE -. P1 only when verified .-> AN[Provider analytics]
```

### Client portal navigation

```mermaid
flowchart TD
  L[Named sign-in or valid scoped link] --> V[Validate client/resource grant]
  V -->|Allowed| P[Portal home]
  V -->|Expired/revoked/invalid| E[Safe access message]
  P --> I[Input requests]
  P --> D[Shared deliverables]
  P --> R[Content awaiting review]
  P --> F[Shared files]
  I --> SU[Submit input if granted]
  R --> CD[Exact version review]
  CD -->|Approver grant| A[Approve / request changes]
  CD -->|Viewer grant| RO[Read only]
  P --> H[Help/contact]
```

### Full content lifecycle

```mermaid
stateDiagram-v2
  [*] --> IDEA
  IDEA --> BRIEF_PENDING
  BRIEF_PENDING --> INPUTS_PENDING
  INPUTS_PENDING --> READY_FOR_PRODUCTION: required inputs accepted or waived
  READY_FOR_PRODUCTION --> IN_PRODUCTION
  IN_PRODUCTION --> INTERNAL_REVIEW: freeze version
  INTERNAL_REVIEW --> IN_PRODUCTION: changes requested
  INTERNAL_REVIEW --> CLIENT_REVIEW: internal review passed and policy requires/allows
  INTERNAL_REVIEW --> APPROVED: client approval not required and policy permits
  CLIENT_REVIEW --> IN_PRODUCTION: changes requested
  CLIENT_REVIEW --> APPROVED: exact version approved
  APPROVED --> READY_FOR_HANDOFF: current policy satisfied
  READY_FOR_HANDOFF --> HANDED_OFF: P0 manual handoff
  HANDED_OFF --> PUBLICATION_UNVERIFIED
  PUBLICATION_UNVERIFIED --> PUBLISHED_CONFIRMED: authorized manual evidence recorded
  INPUTS_PENDING --> BLOCKED
  IN_PRODUCTION --> BLOCKED
  BLOCKED --> IN_PRODUCTION: dependency resolved / waived
  IDEA --> CANCELLED
  READY_FOR_HANDOFF --> CANCELLED
  IN_PRODUCTION --> REJECTED
  HANDED_OFF --> FAILED_HANDOFF
```

### Revision and approval lifecycle

```mermaid
flowchart TD
  V1[Immutable version V1] --> IR[Internal review request]
  IR -->|Changes requested| R1[Revision round + feedback]
  R1 --> V2[Create V2; V1 stays unchanged]
  V2 --> IR
  IR -->|Pass| POL{Client approval policy}
  POL -->|Mandatory| CR[Share exact version with approver]
  POL -->|Optional| OPT[Record policy; authorized bypass may be used]
  POL -->|Not required| EL[Eligible under policy; no approval is fabricated]
  CR -->|Request changes| R1
  CR -->|Approve exact version| AP[Decision bound to V1/V2 hash]
  OPT --> AP
  AP --> EDIT{Material edit?}
  EL --> EDIT
  EDIT -->|Yes| NEW[New version; prior approval is history only]
  EDIT -->|No| HAND[Eligible for P0 handoff]
  NEW --> IR
```

### Publishing and failure handling

```mermaid
stateDiagram-v2
  state "P0 handoff" as P0 {
    PREPARING --> READY_FOR_HANDOFF
    READY_FOR_HANDOFF --> HANDED_OFF
    HANDED_OFF --> PUBLICATION_UNVERIFIED
    PUBLICATION_UNVERIFIED --> PUBLISHED_CONFIRMED: manually supplied evidence
    PREPARING --> FAILED_HANDOFF
    READY_FOR_HANDOFF --> CANCELLED
  }
  state "P1 verified connector only" as P1 {
    DRAFT --> SCHEDULED
    SCHEDULED --> QUEUED
    QUEUED --> IN_PROGRESS
    IN_PROGRESS --> SUCCEEDED
    IN_PROGRESS --> FAILED_RETRYABLE
    FAILED_RETRYABLE --> QUEUED: safe idempotent retry
    IN_PROGRESS --> NEEDS_RECONNECT
    IN_PROGRESS --> UNKNOWN_RECONCILIATION
    UNKNOWN_RECONCILIATION --> SUCCEEDED: provider result found
    UNKNOWN_RECONCILIATION --> FAILED_FINAL: reconciled failure
    SCHEDULED --> CANCELLED
  }
```

### Analytics and reporting lifecycle

```mermaid
flowchart LR
  DP[Delivery plan / source records] --> CALC[Permission-scoped aggregation]
  CALC --> DR[P0 delivery report]
  DR --> VIEW[Review definitions and drill down]
  VIEW --> CSV[Authorized export and audit]
  CON[P1 verified provider connection] --> FETCH[Check scopes/capability and fetch]
  FETCH --> SNAP[Timestamped metric snapshot]
  SNAP --> FRESH{Fresh and available?}
  FRESH -->|Yes| MET[Show source, definition, window]
  FRESH -->|No| UN[Show stale/unavailable; never zero]
  MET --> DR
  UN --> DR
```

## 6. Interaction rules

### Important actions and confirmations

- **Create/save:** validate inline and on submit. Show required-field errors next to controls and a summary for long forms. Preserve safe draft values on recoverable errors.
- **Commitment changes / waive / cancel:** show the affected period, deliverables, old/new values, reason field when configured, and confirmation. Never silently recalculate historical commitments.
- **Upload/import:** preflight type/size/scope; show progress and retry/resume only when supported. Received is distinct from accepted. External link submission clearly says access is controlled externally.
- **Submit for review/share:** display the exact version and client-visible projection before sending. Review requests are idempotent; revoked or expired grants fail safely.
- **Approve/request changes:** show client, item, variant, version and destination; require decision and comment according to policy; success receipt contains version. Prevent stale-version decisions.
- **Handoff:** show final package and exact version; confirmation copy explicitly states external/manual. It cannot set provider-confirmed publication status.
- **Add evidence:** ask user to attest the reference and time; save actor/time, preserve corrections, and use labels for manual evidence.
- **Delete/archive/revoke/disconnect/access change:** confirmation names the resource and foreseeable access/work impact. If action cannot be undone, state that clearly. No confirmation for harmless navigation/filter/view changes.

### Form validation

- Validate required fields, field formats, date/time, parent/tenant consistency, duplicate values, and permission at the server boundary. Client validation is guidance only.
- Show errors in plain language, tied to fields when possible; do not expose stack/provider secrets.
- Dates display in the selected workspace/client timezone once that policy exists; preserve stored absolute time and show timezone context on scheduling.
- For concurrent edits, identify the stale version and offer reload/compare/reapply; never silently overwrite approved or newer content.
- If a save’s result is unknown, show “status not confirmed” and provide a safe refresh/reconcile action rather than duplicate submission.

### Version history and approval status

- Every saved reviewable content change creates an immutable version/snapshot/hash. Show version, author, timestamp, destination variant, and decision history.
- Diff/compare is proposed UX; if unavailable, users can still open prior snapshots. Never represent a mutable draft as the approved snapshot.
- Internal/client decisions append; they are not edited in place. A material change creates a new version. Prior approval remains historical, not current permission.
- Policy states are explicit: mandatory blocks handoff until current version approval; optional allows only an authorized recorded bypass; not required records policy eligibility but no fake approval.
- Approver link is scoped to exact version and may be revoked/expire. Reopening a decision or after-handoff revocation is unresolved.

### Notifications and overdue work

- P1 `NOTIF-001` notifications cover assigned work, review request/decision and publication failures. Re-check access when opened; avoid sensitive previews by default. Channels, preferences, reminders, digest timing, read state and delivery retries are unresolved.
- P0 surfaces show status without requiring a notification: due date, derived overdue flag, owner, blocked reason, waiting party and next action. Overdue uses agreed timezone and excludes completed/waived/cancelled according to a policy still to define.
- Counts and drill-down rows use identical filters and permissions. Do not leak hidden records through totals.

### Error recovery

- Network/temporary error: preserve safe form state and offer retry.
- Validation error: identify specific field and correction.
- Permission/tenant error: deny without revealing record existence; provide a safe route back.
- Upload error: distinguish rejected validation, interruption, storage failure and external-link access issue; allow safe retry.
- Version conflict: reload/compare; never overwrite silently.
- Provider failure/unknown: only P1 verified connector; show reconnect/retry/reconciliation states and avoid blind duplicate publishing.
- Export/report failure: preserve filters, record failure, retry without creating duplicate export job where possible.

## 7. Responsive UX

| Surface | Desktop | Tablet | Mobile |
|---|---|---|---|
| Agency navigation | Persistent sidebar and context header; wide tables/calendar | Collapsible sidebar; filter drawer; tables can scroll or switch to cards | Compact header and bottom tabs/drawer; agenda/list calendar default; settings secondary |
| Client workspace | Overview with multi-column summaries; calendar/list/board | Two-column where readable; contextual tabs and filter sheet | Single-column sections; client identity persistent; no compressed month grid |
| Client approval | Preview beside decision/context panel | Preview and decision panel stacked or split by orientation | Mobile-first one-column, large decision controls, sticky summary of item/version, comments and preview accessible without horizontal scroll |
| Creative preview | Main preview with metadata/version panel | Fit-to-width with collapsible metadata | Responsive image/video container, controls accessible, no hover-only actions; external/download fallback if codec unsupported |
| Video review | Standard browser-supported playback and version context | Responsive playback with controls | Standard playback only when browser supports format; timecoded comments are P2 and not implied; no custom video subsystem in P0 |
| Notifications | Header dropdown/page, route to source | Compact list | Truncated safe summary and deep link to authorized screen; notification does not expose private text by default |
| Content calendar | Month/week/day and list/board modes | Week/agenda default, filters in drawer | Agenda/list default, day navigation; create/edit through accessible form; drag-only scheduling not required |
| Tables and forms | Full columns and inline actions | Hide low-priority columns with row detail | Cards or prioritized columns; labels remain visible; form controls touch-friendly |

Responsive breakpoints, supported browser list, target WCAG level/version, and exact accessibility test method are unresolved. Confirm layouts with real mobile client review usability sessions before approval.

## 8. Design system requirements

These requirements describe reusable behavior and hierarchy, not a new brand identity. Use existing Nexyrium brand assets/tokens if supplied; no color palette, logo, or visual redesign is approved here.

- **Typography:** define semantic tokens for page title, section title, card title, body, helper, metadata and data labels. Keep line length readable, use tabular numerals for comparable counts, and never signal state by font alone.
- **Spacing:** use a consistent token scale for page gutters, section spacing, card padding, form gaps and dense data tables. Scale down gutters on mobile while preserving touch targets. Exact values require design review.
- **Navigation:** persistent desktop agency nav; explicit organization/workspace/client context; breadcrumbs; separate portal shell. Current location and keyboard focus are visible.
- **Buttons:** semantic hierarchy (primary, secondary, quiet, destructive); one primary action per screen region; disabled state explains unmet prerequisites; destructive actions require confirmation.
- **Forms:** labels always visible; required/optional status explicit; helper/error text associated programmatically; save/progress status announced accessibly; avoid placeholder-only labels.
- **Tables:** semantic headers, sortable state announced, keyboard row/actions, responsive card transformation, pagination/virtualization only when needed. Counts and drill-down share filters.
- **Cards:** use for summaries and content items, maintain clear title/action/status hierarchy; avoid nested ambiguous clickable regions.
- **Modals/dialogs:** reserve for focused confirmation or short decision flows; trap/restore focus, allow keyboard escape only when safe, and offer inline page forms for complex editing.
- **Status indicators:** text label plus icon/shape; consistent semantic tokens for draft, waiting, blocked, review, approved, handoff, unverified, published-confirmed, failed, stale/unavailable. Never use green alone to imply provider verification.
- **Empty states:** distinguish no data, no results after filter, no permission, and integration not connected. Provide only actions the user may perform.
- **Accessibility:** keyboard complete; logical focus order; visible focus; screen-reader labels and live status for saves/uploads; non-color-only status; reduced-motion support; accessible media controls; WCAG target TBD.
- **Brand constraint:** do not invent an unapproved brand redesign. Color/typography/logo decisions need owner-provided assets or explicit approval.

## 9. Requirement traceability and gaps

The traceability below maps screens/journeys to existing PRD IDs; it does not create new requirements.

| UX screen / journey | Existing PRD IDs |
|---|---|
| Agency dashboard, client overview, owner journey | DEL-001–002, TASK-002–003, ANALYTICS-002, TEN-003–004 |
| Client list / create client | OPS-001, TEN-003–004 |
| Brand profile / configure brand | OPS-003, TEN-003–005 |
| Monthly plan / create plan | DEL-001–002, TEN-004–005 |
| Campaign management | CAMP-001–002, DEL-001–002, CONTENT-001 |
| Content calendar / content create and assign | CONTENT-001–006, TASK-001–003, DEL-001 |
| Content detail/editor / creator journey | CONTENT-001–004, ASSET-002/004, TASK-001–002, REV-001–005 |
| Asset library / import assets | ASSET-001–005, CONTENT-004, TEN-003 |
| Task/assignment/team workload | TASK-001–004, TEN-001–004 |
| Internal review queue / internal review journey | REV-001, REV-003–005, COLLAB-001, CONTENT-003 |
| Client approval screen / portal review journeys | REV-002–007, COLLAB-001, ASSET-005, TEN-003–004 |
| Publishing centre / manual handoff/evidence | PUB-004–005, REV-003–004, TEN-005 |
| Social connections / P1 connector schedule | INT-001–002, PUB-001–003, PUB-006, NFR-SEC-002, NFR-REL-001 |
| Analytics dashboard / collect metrics | ANALYTICS-001, INT-001–002, TEN-003, NFR-PRIV-001 |
| Client report / monthly report journey | ANALYTICS-002, DATA-002, GOV-001, DEL-001–002; P1 ANALYTICS-001 |
| Settings/integrations | TEN-001–005, INT-001–002, GOV-001, NFR-SEC-002, NFR-PRIV-001 |
| Search and breadcrumb | No direct PRD requirement; proposed navigation UX only. Search security derives from TEN-003/NFR-SEC-001. |
| Notifications | NOTIF-001 is P1; detailed channel, preferences, unread and reminder UX is not specified. |
| Responsive layouts, tablet, media preview, video behavior | NFR-A11Y-001/NFR-COMP-001 are broad; exact breakpoints, formats and usability criteria are gaps. Timecoded review is P2. |
| Billing screens/roles | PRD owner/billing direction exists but detailed billing requirements and role grants are absent; no billing flow is specified here beyond navigation boundary. |

### Requirement gaps and conflicts

- Search, breadcrumbs, notification inbox/preferences/reminders, mobile navigation, client-safe report sharing, and calendar interaction details lack dedicated acceptance criteria. UX treatment above is proposed, not an approved new requirement.
- PRD account manager has `M*` on client approval/revision decisions; role IA proposes coordination only. Resolve before implementing the client review permission.
- Organization/workspace/client cardinality and “client workspace” meaning remain unresolved in PRD/domain model.
- PRD has both P0 manual handoff and P1 connector scheduling/metrics. Screens preserve the distinction; no unsupported provider operation is added.
- PRD’s P0 client reviewer link assumes secure sharing but named identity vs anonymous link assurance, expiry defaults and forwarded-link behavior are not fully specified.
- PRD requires mobile submission (ASSET-005) and accessible core workflows (NFR-A11Y-001), but exact browser/format/breakpoint/WCAG targets are missing.
- UI-level “published confirmed” from manual evidence can be mistaken for independent verification. Labels must say evidence was manually supplied unless a future provider confirms it.

## 10. Unresolved decisions

### Product-owner decisions

1. Approve or revise proposed navigation hierarchy, screen names and dashboard default audience.
2. Clarify account manager `M*` on client approval: coordination versus decision/override.
3. Decide whether agency manager is separate from agency admin and how user-facing profiles compose into permission grants.
4. Decide client context vs database Workspace cardinality and cross-workspace sharing.
5. Define client approver/viewer identity, link defaults, expiry, access strength and whether viewer can submit/comment.
6. Define client approval policy defaults, self-review, multiple approvers, policy changes during review, revocation after handoff, and “material edit.”
7. Define notification channels, preferences, reminders, retention and client-safe message content.
8. Define settings/billing delegation, plan/seat behavior, and whether client reviewers are included without paid seats.
9. Define supported date/timezone display, browser matrix, accessibility target, upload formats/limits and media-preview fallbacks.
10. Define exact status/count rules for overdue, partial completion, waived/cancelled work and manually supplied publication evidence.
11. Decide if search is in scope and its acceptance criteria; do not assume it is required by existing PRD.
12. Real Nexyrium workflow audit and independent external validation remain pending; no UX assumptions here are validated research.

### Recommendations (not approved requirements)

- Keep the portal as a clearly separate access surface and make all shared resources explicit.
- Put P0 delivery visibility and handoff first in agency UX; visually isolate P1 provider capabilities until verified.
- Keep search, notifications, and portal sharing permission-aware and auditable.
- Test mobile approval with real external approvers and test the agency calendar with actual audited Nexyrium workflows before locking interaction patterns.
- Retain role profiles as composable capabilities and keep billing, client approval, publish, and organization ownership grants distinct.

No implementation, schema, migration, dependency, deployment, runtime, or Phase 01 approval is included in this UX specification.
