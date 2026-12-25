# Domain model and tenant ownership

**Status:** Proposed conceptual model aligned to reconciled PRD v2.0 draft; not a database schema or approved technical decision. Real customer validation remains pending.  
**Source:** [`PRD.md`](PRD.md), especially requirements TEN-001–005 and state machines.

## Scope rules

- `Organization` is the security and billing boundary. Every tenant-owned row has an explicit `organization_id`.
- `Workspace` is an operational partition inside one organization. Workspace-owned rows carry both `organization_id` and `workspace_id`.
- Organization-owned users, memberships, audit entries, and provider connections may not have a workspace. Whether client/brand records are organization-owned or workspace-owned is an open product decision; the working assumption is organization-owned with explicit workspace assignments.
- Derive tenant scope from authenticated membership or a verified service-job record. Never accept client-supplied tenant IDs as authorization.
- Child-parent relations must be tenant-consistent; use composite foreign keys/unique constraints where supported, then enforce service checks as well.
- Client portal identities and scoped links are separate principals with a constrained resource/action scope, not workspace members by default.

## Entities and relationships

```mermaid
erDiagram
  ORGANIZATION ||--o{ ORGANIZATION_MEMBER : contains
  USER ||--o{ ORGANIZATION_MEMBER : joins
  ORGANIZATION ||--o{ WORKSPACE : contains
  WORKSPACE ||--o{ WORKSPACE_MEMBER : contains
  USER ||--o{ WORKSPACE_MEMBER : joins
  ORGANIZATION ||--o{ CLIENT : owns
  CLIENT ||--o{ CLIENT_CONTACT : has
  CLIENT ||--o{ BRAND_PROFILE : describes
  CLIENT ||--o{ CAMPAIGN : requests
  CLIENT ||--o{ DELIVERY_PLAN : commits
  DELIVERY_PLAN ||--o{ DELIVERABLE_DEFINITION : defines
  DELIVERABLE_DEFINITION ||--o{ DELIVERABLE_INSTANCE : instantiates
  CAMPAIGN ||--o{ DELIVERABLE_INSTANCE : groups
  DELIVERABLE_INSTANCE ||--o{ BRIEF : described_by
  DELIVERABLE_INSTANCE ||--o{ INPUT_REQUEST : needs
  INPUT_REQUEST ||--o{ INPUT_SUBMISSION : receives
  CLIENT ||--o{ CONTENT_ITEM : owns
  CAMPAIGN o|--o{ CONTENT_ITEM : groups
  CONTENT_ITEM ||--o{ CONTENT_VARIANT : targets
  CONTENT_VARIANT ||--o{ CONTENT_VERSION : versions
  CONTENT_VERSION ||--o{ APPROVAL_DECISION : reviewed_as
  CONTENT_VERSION ||--o{ REVIEWER_LINK : shares
  CONTENT_ITEM ||--o{ REVISION_ROUND : reviews
  CONTENT_VARIANT ||--o{ SCHEDULED_PUBLICATION : schedules
  SCHEDULED_PUBLICATION ||--o{ PUBLISHING_ATTEMPT : attempts
  ORGANIZATION ||--o{ SOCIAL_CONNECTION : authorizes
  SOCIAL_CONNECTION ||--o{ SCHEDULED_PUBLICATION : destination
  CONTENT_VERSION ||--o{ PUBLISHING_HANDOFF : prepared_as
  PUBLISHING_HANDOFF ||--o{ MANUAL_PUBLICATION_EVIDENCE : evidenced_by
  ORGANIZATION ||--o{ MEDIA_ASSET : owns
  MEDIA_ASSET }o--o{ CONTENT_VERSION : attached_to
  ORGANIZATION ||--o{ AUDIT_EVENT : records
```

The diagram is conceptual. Exact cardinality, workspace assignment, and whether approval binds to content version or destination variant version require product decisions. Recommended design binds to an immutable variant version/hash and explicit destination scope.

## Entity catalogue

| Entity | Tenant scope | Key relationships / invariants |
|---|---|---|
| User | Global identity | May join multiple organizations; identity provider subject unique. |
| Organization | Root tenant | Owns memberships, workspaces, clients, connections, audit and policies. |
| OrganizationMember | Organization | Unique `(organization_id,user_id)`; status and role grants auditable. |
| Workspace | Organization | Unique scoped name/slug; belongs to exactly one organization. |
| WorkspaceMember | Organization + workspace | References organization membership; cannot outlive parent membership. |
| Role/PermissionGrant | Organization or system definition | Role assignment scoped; owner recovery and least privilege policy required. |
| Invitation | Organization + optional workspace | High-entropy digest, expiry, revocation, intended role/scope, single-use acceptance. |
| Client / Brand | Organization; workspace assignment TBD | Contacts, campaigns, briefs, deliverables, content. Archived state preferred over destructive delete. |
| ClientContact / PortalPrincipal | Organization + client | Visibility limited to shared resources and explicit actions. |
| BrandProfile | Organization + client | Operating context, brand guidance and versioned changes; client visibility policy applies. |
| DeliveryPlan | Organization + workspace + client | Period, deliverable quantity/type, target date/cadence, owner; source of promise totals, not a profitability estimate. |
| DeliverableDefinition | Organization + workspace + client | Type/format and planned quantity within a delivery plan; changes are versioned or audited. |
| DeliverableInstance | Organization + workspace + client | One promised unit linked to plan/definition and optionally campaign/content; committed/completed/waived/cancelled/additional-scope outcome. |
| Campaign | Organization + workspace | Belongs to client; groups deliverables/content; dates and status. |
| BriefTemplate / Brief | Organization + workspace, client-scoped | Reusable template and versioned campaign/deliverable brief; response attribution and due dates. |
| InputRequest / InputSubmission | Organization + workspace, client-scoped | Per-item requested/received/accepted/rejected/replacement/waived state; supports private upload or explicitly external storage reference. |
| ContentItem | Organization + workspace | Parent creative concept; belongs to client, optionally campaign/deliverable. |
| ContentVariant | Organization + workspace | Destination-specific format/text/media/schedule references. |
| ContentVersion | Organization + workspace | Immutable snapshot/hash; version sequence unique within variant. |
| MediaAsset / ContentMedia | Organization + optional workspace | Binary in object store; DB metadata, ownership, checksum, scan/visibility/lifecycle. |
| Task / Assignment / TaskDependency | Organization + workspace | Scoped assignee membership, due/status, blocked party/reason, dependency edges; prevent cycles and preserve reassignment history. |
| Comment / Mention | Organization + workspace | Explicit internal/client visibility; never infer portal visibility from parent alone. |
| ApprovalPolicy | Organization + workspace + client/content class | Mandatory, optional or not-required policy, effective date and actor; changes are audited. |
| ReviewRequest / ApprovalDecision | Organization + workspace | Binds exact immutable version/hash and destination scope, reviewer, policy snapshot, decision, timestamp; history append-only. |
| ReviewerLink | Organization + workspace | Hashed high-entropy token, exact version/resource/action scope, expiry/revocation and access/use audit; raw token not stored or logged. |
| RevisionRound | Organization + workspace + deliverable/content | Review cycle and included-round configuration; exceeding allowance creates a scope-review state, never automatic billing. |
| SocialConnection | Organization; workspace access policy TBD | Provider account identity, scopes/status, encrypted credential or secret reference. |
| DestinationCapability | Provider/account type/content type/action | Evidence URL/date, required scope, eligibility, review status, limits. |
| ScheduledPublication | Organization + workspace | Variant version, connection, intended time/timezone, idempotency key, state. |
| PublishingAttempt | Organization + workspace | Attempt sequence, sanitized result, timing, retry, reconciliation evidence. |
| PublishingHandoff | Organization + workspace | Exact approved version, destination, planned time, final handoff package and handoff actor/time; external/manual outcome is not inferred. |
| ManualPublicationEvidence | Organization + workspace | Manually supplied reference/URL, timestamp, submitter, evidence type and correction history; label remains manually supplied. |
| ExternalPublicationReference | Organization + workspace | Provider object ID/URL; unique within provider/account where valid. |
| MetricsSnapshot | Organization + workspace | Provider source, account/object, metric definition, time window, fetched time. |
| Notification | Organization + optional workspace | Recipient, event reference, delivery state, dedupe key, preferences. |
| AuditEvent | Organization | Actor/service, tenant, action, target, time, result, redacted metadata; append-only. |
| WorkflowRun | Organization + workspace | Durable workflow state/version and correlated events; no hidden mutable side effects. |

Agency-finance entities (time, retainer allocation, cost rate, profitability) and AI memory/automation policy are later-phase entities, gated by customer and privacy validation.

## Integrity and data lifecycle rules

1. Use opaque stable IDs; never treat obscurity as authorization.
2. Carry tenant scope in unique constraints and references when practical (for example, `(organization_id,id)` pairs).
3. Make publication idempotency unique within the relevant tenant/provider operation and retain attempt history.
4. Persist content versions, review policy snapshots and approval decisions immutably; every content-affecting edit creates a new version and cannot inherit approval.
5. Separate secret values from connection metadata; store only encrypted material or a secret-system reference.
6. Store media blobs outside PostgreSQL; enforce ownership on upload, attach, download, replacement, and deletion.
7. Define retention, legal hold, export, account deletion, backups, and backup expiry before production data.
8. Background messages carry record IDs and correlation/idempotency values; worker reloads and verifies tenant, version, capability, and authorization state before action.
9. If PostgreSQL RLS is selected, establish tenant context transaction-locally and test the real pool mode; application authorization remains mandatory.

## Open model decisions

- Whether client/brand scope is organization-wide or workspace-owned; whether a client can be shared between workspaces.
- How recurring delivery-plan periods, plan amendments, partial completion, additional scope, and owner-defined deliverable types are represented.
- Whether social connections are organization- or workspace-owned and who can use one.
- Whether workspace membership can grant client access independent of individual assignment.
- Exact identity model for client reviewers and anonymous scoped review links.
- Content version granularity and approval scope (per variant/version/destination or grouped destinations); definition of any non-material edit exception.
- Default approval policy and who may configure mandatory, optional, or not-required client approval.
- Definition of revision round, included-round configuration, and scope-review workflow.
- Proof standard and correction/revocation behavior for manual publication evidence.
- Hard delete, soft delete, retention, legal hold, and export rules by entity.
- Whether RLS is used and which ORM/driver transaction behavior supports it.
- Audit retention, privacy rights, and internal support access model.
