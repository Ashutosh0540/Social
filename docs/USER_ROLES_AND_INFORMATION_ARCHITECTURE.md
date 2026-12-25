# User roles and information architecture

**Status:** Proposed product-facing role and navigation model.  
**Authority:** `docs/PRD.md` remains authoritative for requirements and P0/P1/P2 scope. This document explains a proposed application organization and maps user types to PRD permission profiles; it does not change requirement priorities or approve unresolved policy.

## 1. Purpose and role model

Nexyrium Social is a multi-tenant social media operations platform. Its user types are **permission profiles**, not mandatory employee positions. One person may hold several profiles or responsibilities, and responsibilities may be assigned differently across organizations and client workspaces. A profile never grants access outside the user’s organization, explicit workspace/client assignment, and resource scope.

The PRD includes some roles not named below (agency manager, internal reviewer, publisher, client reviewer, automation/service actor), while this document uses more task-oriented user types. The mapping in Section 2 is proposed for navigation and permission discussion; it does not create separate accounts or require a person to hold one job title.

## 2. Product user types and proposed profile mapping

| User type | Proposed mapping to PRD profile(s) | Main responsibilities in the product |
|---|---|---|
| Agency owner | Organization owner | Organization oversight, client delivery visibility, delegated team/settings governance, billing and high-level operational controls. Cannot impersonate a client approver. |
| Agency admin | Organization admin; may receive delegated agency-manager grants | Manage operational setup, member/workspace access, and client operations where authorized. Billing and ownership changes stay separately controlled. |
| Account manager | Account manager; may receive agency-manager grants for assigned clients | Manage assigned client context, briefs, inputs, delivery plans, client coordination, and review requests. Client approval decision authority remains unresolved where PRD currently says `M*`. |
| Content strategist | Creator profile plus optional internal-review grant | Shape briefs/content concepts and edit assigned content. The profile does not imply strategy ownership for every client. |
| Designer/video editor | Creator profile plus optional internal-review grant | Work on assigned creative assets/versions, attach authorized media, respond to revision notes, and submit work for review. |
| Social media manager | Publisher profile; may also hold account-manager or creator grants | Prepare destination variants and P0 manual handoff; P1 connector publishing only where the selected provider capability and grants are verified. |
| Analyst | Analyst profile | Read permitted delivery/reporting data and, in P1, permitted provider metrics. No mutation or export beyond separately granted permissions. |
| Client approver | Client reviewer with explicit approval grant | Review a shared exact version and approve/request changes when the client/workflow policy requires or allows approval. |
| Client viewer | Client reviewer with read-only grant | View only explicitly shared briefs, requests, deliverables, or content. No approval decision unless separately granted the client-approver capability. |

An **internal review grant** is represented as a capability within an assigned profile, not an assumed employee position. Similarly, the PRD’s agency manager, publisher, and automation/service actor remain valid permission concepts even when they are not listed as employee-facing user types here.

## 3. Permission model and detailed matrix

### Permission meanings

- `M` — create/update/manage records within assigned scope.
- `R` — read within assigned scope.
- `C` — configure settings or workflow; does not imply billing or ownership transfer.
- `A` — make an approval/revision decision as the designated reviewer.
- `H` — prepare or record P0 manual publishing handoff/evidence. It does not mean publish succeeded.
- `P*` — P1 publishing through a connector that is separately verified and enabled for that account, content type, and permission set.
- `B` — billing actions.
- `—` — no access by default.
- `*` — only when assigned/delegated and limited to explicitly authorized clients/workspaces/resources.

All cells are subject to tenant isolation, server-side authorization, and the PRD’s per-resource scope. P0/P1 are the current proposed PRD priorities and are not changed here.

| Capability | Agency owner | Agency admin | Account manager | Content strategist | Designer/video editor | Social media manager | Analyst | Client approver | Client viewer |
|---|---|---|---|---|---|---|---|---|---|
| Organization management | M/C | M/C* | — | — | — | — | — | — | — |
| Client workspaces | M | M* | M* | R* | R* | R* | R* | R* | R* |
| Brand profiles | M | M* | M* | R/M* | R/M* | R/M* | R* | R* | R* |
| Content creation and editing | M | M* | M* | M* | M* | M* | R* | R* (shared version only) | R* (shared only) |
| Internal review | A/M | A/M* | A/M* | A* (if delegated) | A* (if delegated; avoid self-review policy TBD) | A* (if delegated) | R* | — | — |
| Client approval | — | — | M*/coordinate only† | — | — | — | — | A* | R* |
| Publishing | H/P* | H/P* | H* | H* | H* (assigned package) | H/P* | R* | — | — |
| Analytics and reports | R/M | R/M* | R* | R* | R* | R* | R* (export only if granted) | R* (shared client report only) | R* (shared report only) |
| Team management | M | M* | — | — | — | — | — | — | — |
| Billing and settings | B/C | C* (billing permission requires explicit delegation) | — | — | — | — | — | — | — |

`†` **Conflict requiring a product decision:** the current PRD permission matrix gives the account manager `M*` for “Client approval/revision decision.” That can be interpreted as allowing the agency account manager to decide on behalf of the client. This document proposes interpreting it as coordination of the request/status only, with the client approver making the client decision. The PRD must be clarified by the product owner before implementation; this document does not override it.

### Permission guardrails

1. Combining profiles is additive only within the person’s organization and assigned resources; it does not bypass tenant scope or approval state.
2. A user cannot approve a version on behalf of a client merely because they can manage the workflow. Whether internal reviewers may self-approve their own work remains a PRD decision.
3. P0 publishing permission means package preparation/handoff and manual evidence entry. It must not be rendered as automatic publishing or a confirmed post.
4. P1 `P*` actions require the connector capability, account eligibility, provider permissions, approved app status where applicable, current connection, exact current approved version, and action-level authorization.
5. Organization owners/admins cannot see client-portal content unless normal organization/workspace access grants it. Client users never receive organization membership by implication.
6. Billing, transfer of ownership, role assignment, deletion/export, and provider credential access should be separate capabilities even if the UI groups them under settings.
7. The matrix is a proposed baseline. Custom roles, audit access, support access, assignment rules, and delegation expiry remain unresolved.

## 4. Organization, client workspace, and client portal boundaries

### Organization boundary

The organization is the tenant/security boundary described in the PRD and domain model. It owns organization membership, role grants, client records, workspaces, policies, audit history, and authorized integration metadata. All protected operations must derive tenant context from verified membership or a verified service job. Selecting an organization in the UI is context selection, not proof of authorization.

### Client workspace boundary

The PRD treats a workspace as an operational partition inside an organization and currently assumes a client/brand is organization-owned with workspace assignment still to be decided. This document uses **client workspace** as a proposed user-facing context for work on one client. It does **not** decide that each client must map one-to-one to a database `Workspace`.

The hierarchy below is therefore a navigation proposal:

`Organization → operational workspace(s) → client context(s) → campaigns/delivery plans/content`

Whether a client context is a workspace, a client record assigned to one or more workspaces, or its own scoped container is unresolved. Access should be the intersection of organization membership, workspace membership, client/resource assignment, and capability grants.

### Client portal boundary

The client portal is an external, limited access surface for named client users or secure scoped links. A portal grant exposes only explicitly shared briefs, requested inputs, deliverables, content versions, client-visible comments, and permitted reports. It must not expose internal notes/comments, unshared variants, other client records, agency team/billing settings, audit logs, or provider credentials.

Client approver and client viewer are capability profiles over this boundary. Approval requires an explicit grant and applies only to the exact version and destination scope presented. A viewer is read-only. Reviewer-link identity assurance, authentication, expiry, revocation, forwarding, and link-versus-named-user defaults remain product/security decisions; the PRD’s secure-link requirements still apply.

## 5. Proposed application navigation and screen hierarchy

Navigation is permission-aware but is not an authorization boundary. A hidden menu item does not replace server checks. The hierarchy is proposed and does not add a new P0/P1/P2 feature.

```mermaid
flowchart TD
  A[Sign in / invite acceptance] --> B[Organization and workspace switcher]
  B --> C[Agency home]
  C --> C1[My work]
  C --> C2[Owner delivery overview]
  C --> C3[Approvals and blockers]
  B --> D[Clients]
  D --> D1[Client workspace context]
  D1 --> D2[Overview and brand profile]
  D1 --> D3[Briefs and input requests]
  D1 --> D4[Delivery plans and deliverables]
  D1 --> D5[Campaigns]
  B --> E[Content operations]
  E --> E1[Calendar]
  E --> E2[List / board]
  E --> E3[Content detail and variants]
  E3 --> E4[Media and version history]
  E3 --> E5[Internal review]
  E3 --> E6[Client review status]
  B --> F[Publishing]
  F --> F1[P0 handoff packages]
  F --> F2[P1 connections / schedules / attempts]
  B --> G[Reports]
  G --> G1[P0 delivery reports]
  G --> G2[P1 provider metrics]
  B --> H[Organization settings]
  H --> H1[Members / roles]
  H --> H2[Security / integrations]
  H --> H3[Billing]
  X[Client portal: shared request, deliverable, content version, comments, decision] -. scoped access only .-> D1
```

### Screen behavior by surface

- **Agency home:** role-scoped personal work and owner-level delivery summary. Drill-down results must reconcile to the visible count and permissions.
- **Client context:** brand profile, briefs/input requests, delivery plan, campaign, deliverable and activity history. Internal notes are visually and access-control separated from client-visible material.
- **Content detail:** parent item, destination variants, media, immutable versions, tasks/dependencies, comments, review decisions, and handoff state.
- **Client portal:** only explicitly shared resources; viewer and approver actions are separately permissioned.
- **Publishing:** P0 handoff is visually distinct from P1 connector scheduling and publication evidence. `handed_off` is never labeled `published`.
- **Reports:** P0 reports derive from delivery records; P1 provider metrics show provenance/freshness; no inferred profitability or unsupported metrics.
- **Settings:** group organization, team, integrations, and billing navigation while keeping permissions separate.

## 6. Main user journeys

These journeys describe proposed use of the PRD’s current scope. They do not claim observed Nexyrium or external customer behavior.

### Agency owner — understand delivery and govern access

1. Select the authorized organization and workspace.
2. Review committed, completed, overdue, blocked, waiting, approved, and handoff-ready work.
3. Open a count to inspect its underlying client/deliverable records.
4. Review ownership and blockers; delegate or reassign within authorized scope.
5. Review client delivery reports and export authorized records.
6. Manage team/settings/billing only through separately granted capabilities.

### Account manager — coordinate a client commitment

1. Open an assigned client context and inspect its brand profile and active delivery plan.
2. Create/update a brief or campaign-linked deliverable and record required inputs and due dates.
3. Request assets through the scoped portal and track receipt/acceptance or missing-input blockers.
4. Coordinate assigned work, due dates, comments, and review requests.
5. Share the exact version with the client approver and track the client’s decision; do not decide approval on the client’s behalf unless a future explicit policy says otherwise.
6. Prepare/coordinate P0 handoff after current policy requirements are satisfied.

### Content creator — produce and revise a version

1. Open assigned work from My Work or the client/content view.
2. Check brief, accepted inputs, required format, destination variant, due date, and dependencies.
3. Create/edit assigned content and attach authorized media or external references.
4. Submit an immutable version for internal review.
5. Address feedback by producing a new version; old versions and decisions remain traceable.
6. Respond to assignment/review status without seeing unrelated client data.

### Social media manager — prepare distribution

1. Inspect the exact version and approval policy for the destination variant.
2. Prepare the final asset/copy/links/hashtags/platform notes in a P0 handoff package.
3. Mark it ready/handed off without asserting publication success.
4. Record manually supplied publication reference and timestamp when authorized, with evidence attribution.
5. In P1 only, use a connector if current provider capability, permissions, account eligibility, and product verification permit; handle unknown outcomes through reconciliation.

### Client approver — decide on shared work

1. Open a named or scoped, valid portal grant for a specific client/work item/version.
2. Review only shared content, relevant context, and client-visible comments.
3. Approve or request changes on the exact presented version with a decision/comment.
4. See that later edits create a new version and require the configured approval path.
5. Have no access to internal notes, other clients, organization settings, or unshared content.

### Client viewer — inspect shared status

1. Open the client portal with a read-only grant.
2. View explicitly shared brief/input status, deliverables, content version, and permitted report/status.
3. Follow authorized links or provide an input only when that separate action is granted.
4. Cannot approve, edit internal content, publish, access another client, or see internal-only comments.

## 7. Collaboration workflow

```mermaid
sequenceDiagram
  actor Owner as Agency owner/admin
  actor AM as Account manager
  actor Creator as Strategist / designer / editor
  actor Reviewer as Internal reviewer
  actor Client as Client approver/viewer
  actor SMM as Social media manager
  participant App as Nexyrium Social

  Owner->>App: Set organization/workspace access and delivery ownership
  AM->>App: Create client brief, delivery plan item, and input requests
  Client->>App: Submit requested input (if granted)
  App-->>AM: Show received / missing / blocked state
  AM->>App: Assign content and due date
  Creator->>App: Create variant and immutable version V1
  Creator->>Reviewer: Submit V1 for internal review
  Reviewer->>App: Approve internally or request changes
  opt Client approval policy requires or allows it
    AM->>App: Share exact V1 with scoped client access
    Client->>App: Approve V1 or request changes
  end
  alt Changes requested or material edit
    Creator->>App: Create V2; prior decision remains history only
    App-->>Reviewer: Require configured review path again
  else Current version eligible
    SMM->>App: Prepare P0 handoff package for exact approved version
    App-->>SMM: Handoff recorded, not publication-confirmed
    opt Later P1 connector is verified and enabled
      SMM->>App: Schedule through authorized connector
      App-->>SMM: Attempt result / reconnect / unknown reconciliation state
    end
  end
```

## 8. Conflicts with existing documentation

| Topic | Existing source | This document’s proposal | Resolution needed |
|---|---|---|---|
| Role names | PRD lists organization owner/admin, agency manager, account manager, creator, internal reviewer, publisher, analyst, client reviewer, and service actor. | User-facing roles split creator into strategist/designer and publisher into social media manager; client reviewer into approver/viewer. | Approve mapping and capability-grant model; do not remove PRD roles silently. |
| Account manager approval access | PRD permission matrix grants account manager `M*` for client approval/revision decision. | Treat as workflow coordination, not client decision authority. | Clarify whether `M*` means administer request/status or decide/override. |
| Client workspace cardinality | PRD/domain model leaves client organization/workspace ownership and assignment open. | Uses client workspace as UI context without requiring a 1:1 database Workspace. | Decide client-to-workspace cardinality and cross-workspace sharing before schema/API design. |
| Publishing scope | PRD P0 is manual handoff; P1 includes verified connectors/scheduling. | Navigation separates P0 handoff and P1 connector screens. | No conflict intended; keep this distinction in implementation and marketing. |
| Billing and roles | PRD describes owner billing/organization authority but does not define billing sub-permissions or role delegation fully. | Billing is a separate `B` capability; settings access does not imply billing. | Define billing role, owner-only operations, delegated admins, subscription lifecycle, and audit policy. |
| Client viewer vs approver | PRD has one client reviewer role with read/upload/comment/approve “when enabled.” | Separates read-only viewer from explicit approver capability. | Approve capabilities and whether portal identity is named, link-based, or both. |
| P0/P1/P2 | PRD is authoritative and places provider analytics/publishing in P1, delivery reporting and manual handoff in P0. | Follows those priorities and adds no new priority. | No priority change proposed. |

## 9. Unresolved permission and product decisions

- Whether profile grants are fixed presets, composable capabilities, or both; who can create custom roles and whether custom-role editing is P1/P2.
- Whether PRD agency manager is a distinct profile from agency admin and which user type receives its grants.
- Whether account managers can create/change commercial delivery plans, waive/cancel commitments, or only coordinate records.
- Exact meaning of account-manager `M*` on client approval; client approver delegation, multiple approvers, quorum, and approval order.
- Whether an internal reviewer can review their own content and which roles can publish/handoff.
- Whether a client viewer can submit briefs/assets or comment; each should be an explicit capability rather than implied read access.
- Client/workspace ownership and sharing, portal resource boundary, named identity versus link, link forwarding and identity assurance.
- Organization owner/admin powers for member removal, role assignment, ownership transfer, billing, data deletion/export, and audit visibility.
- External reviewers/clients’ seat and billing treatment; synthesis recommendation is proposed, not commercially validated.
- How P1 connector permissions combine with P0 handoff access and how provider/account capability revocation affects queued content.
- Which client data and reports are visible to analysts, creators, and client roles by default.
- Timezone, localization, accessibility, and supported browser requirements for navigation and portal.

## 10. Evidence and approval status

These roles, matrix refinements, and navigation are proposed design artifacts, not validated customer requirements. Nexyrium’s internal design-partner audit is pending; independent external agency validation is also pending. No employee responsibilities or customer behavior are inferred here. The PRD remains authoritative until the product owner approves changes. This document does not approve Phase 01 or any runtime, database, authentication, queue, media, tenancy, or deployment decision.
