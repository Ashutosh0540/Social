# Integration registry and verification policy

**Status:** Candidate registry only; no provider API capabilities are verified.  
**Last reviewed:** 2026-12-24.  
**Requirement:** INT-001, INT-002, PUB-001–004, ANALYTICS-001, ENGAGE-001.

## Classification

| Class | Meaning | Required permission/evidence |
|---|---|---|
| `OFFICIAL_API_PUBLISH` | Candidate direct publish or draft creation through a provider API | Official product/API documentation, exact account/content eligibility, OAuth scopes, app review state, rate/media constraints, test-account evidence, dated production verification before availability claim |
| `OFFICIAL_API_READ_SYNC` | Candidate API read or sync of accounts, analytics, engagement, assets, or records | Official docs, scopes, fields, pagination/rate limits, retention/privacy, account eligibility, tested evidence |
| `FILE_IMPORT_EXPORT` | User-mediated data transfer with documented file format; no provider connection implied | User authorization, tenant-safe mapping, validation, audit, redaction, partial-failure and duplicate policy |
| `MANUAL_HANDOFF` | Prepare content and guide a user to publish/act externally | User explicitly initiates handoff; record only handoff, never claim external success |
| `FUTURE_CANDIDATE` | Listed for research only; no release commitment | Customer demand and product-owner prioritization before official research |

Provider entries below are **research candidates**. Classification means the kind of capability to investigate, not a claim that a provider API supports it. Any direct capability needs official evidence at the provider/product/API and account/content-type level. No permissions/scopes have been checked as of this document.

## Candidate registry

| Provider / product area | Candidate class | Candidate capability | Permission / access to investigate | Verification status |
|---|---|---|---|---|
| Instagram / Meta | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Publish eligible content; read permitted account/media insights | Meta app, account eligibility, publish/read scopes, review and business linkage | `PROPOSED — NOT RESEARCHED` |
| Facebook Pages / Meta | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Page publishing and permitted insights/engagement | Page task/access tokens, publish/read scopes, app review | `PROPOSED — NOT RESEARCHED` |
| LinkedIn | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Eligible organization/member content and analytics | Product access, organization/admin grants, scopes, partner approval | `PROPOSED — NOT RESEARCHED` |
| TikTok | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Eligible video/photo publishing and permitted reads | App/product approval, creator/account eligibility, scopes | `PROPOSED — NOT RESEARCHED` |
| YouTube | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Video upload and permitted channel/video statistics | OAuth scopes, quota, channel ownership, verification/review | `PROPOSED — NOT RESEARCHED` |
| Pinterest | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Pin creation and permitted analytics | App approval, account scope, endpoint eligibility | `PROPOSED — NOT RESEARCHED` |
| Threads | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Eligible publishing and insights | Meta app/product access, scopes, account eligibility | `PROPOSED — NOT RESEARCHED` |
| X | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Post operations and permitted analytics | Developer plan/access tier, scopes, quotas | `PROPOSED — NOT RESEARCHED` |
| Google Business Profile | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Eligible profile updates and performance reads | Project/API enablement, verified location manager, OAuth scopes | `PROPOSED — NOT RESEARCHED` |
| Reddit | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Eligible submissions and permitted reads | OAuth scopes, app type, subreddit/user rules, rate limits | `PROPOSED — NOT RESEARCHED` |
| Bluesky | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Posts and public/account data | User authorization/session model, service limits | `PROPOSED — NOT RESEARCHED` |
| Mastodon (instance-dependent) | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Posts and permitted account reads | Per-instance app registration/scopes and server policy | `PROPOSED — NOT RESEARCHED` |
| Snapchat | FUTURE_CANDIDATE | Publishing/insights research | Partner access, account eligibility, product-specific scopes | `PROPOSED — NOT RESEARCHED` |
| WordPress | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Post publishing and content sync | Site application password/OAuth, role, site/API availability | `PROPOSED — NOT RESEARCHED` |
| Ghost | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Content publishing/sync | Site admin integration key and role | `PROPOSED — NOT RESEARCHED` |
| Webflow | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | CMS item publication/sync | Workspace/site OAuth scopes and plan/API access | `PROPOSED — NOT RESEARCHED` |
| Mailchimp | OFFICIAL_API_PUBLISH; OFFICIAL_API_READ_SYNC | Campaign/content operations and reporting | Account authorization, scopes, audience/campaign permissions | `PROPOSED — NOT RESEARCHED` |
| beehiiv | FUTURE_CANDIDATE | Newsletter publishing/sync research | Product/API availability and account permissions | `PROPOSED — NOT RESEARCHED` |
| Substack | MANUAL_HANDOFF; FILE_IMPORT_EXPORT | Prepared copy/files and user-mediated handoff | User-owned account; no API capability assumed | `PROPOSED — NOT RESEARCHED` |
| RSS / podcast workflow | FILE_IMPORT_EXPORT; MANUAL_HANDOFF | Feed ingest/export and prepared publishing handoff | User provides feed/file; destination account access remains external | `PROPOSED — NOT RESEARCHED` |
| WhatsApp Business | OFFICIAL_API_READ_SYNC; FUTURE_CANDIDATE | Business messaging/template workflows research | Business verification, approved templates, scopes and consent | `PROPOSED — NOT RESEARCHED` |
| Telegram | OFFICIAL_API_READ_SYNC; FUTURE_CANDIDATE | Bot-mediated messaging/community workflow | Bot token scoped to user-configured chats; consent | `PROPOSED — NOT RESEARCHED` |
| Discord | OFFICIAL_API_READ_SYNC; FUTURE_CANDIDATE | Bot-mediated community workflow | Bot installation/admin permissions, intents | `PROPOSED — NOT RESEARCHED` |
| Slack | OFFICIAL_API_READ_SYNC; FUTURE_CANDIDATE | Workspace messaging/notifications | Workspace installation, scopes, admin approval | `PROPOSED — NOT RESEARCHED` |
| Microsoft Teams | OFFICIAL_API_READ_SYNC; FUTURE_CANDIDATE | Team messaging/notifications | Tenant consent, delegated/application permissions | `PROPOSED — NOT RESEARCHED` |
| Canva | MANUAL_HANDOFF; FILE_IMPORT_EXPORT | Link/file handoff, import/export research | User-authorized account; integration/API access TBD | `PROPOSED — NOT RESEARCHED` |
| Figma | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Authorized design metadata/assets or file handoff | OAuth scopes, file access, plan/API permissions | `PROPOSED — NOT RESEARCHED` |
| Adobe Express | MANUAL_HANDOFF; FILE_IMPORT_EXPORT | Prepared asset handoff | User-managed access; API capability unverified | `PROPOSED — NOT RESEARCHED` |
| Google Drive | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | User-authorized file selection/sync | OAuth scopes, shared-drive policy, owner consent | `PROPOSED — NOT RESEARCHED` |
| Dropbox | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | User-authorized file sync | OAuth scopes, team/individual account access | `PROPOSED — NOT RESEARCHED` |
| OneDrive | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | User-authorized file sync | Microsoft identity, delegated scopes, tenant consent | `PROPOSED — NOT RESEARCHED` |
| Google Calendar | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Calendar event sync/export | OAuth scopes and calendar selection | `PROPOSED — NOT RESEARCHED` |
| Outlook Calendar | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Calendar event sync/export | Microsoft Graph scopes and tenant consent | `PROPOSED — NOT RESEARCHED` |
| ClickUp / Notion / Asana / Trello / monday.com | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Task/project sync or import/export research | Per-provider workspace installation, scopes, plan access | `PROPOSED — NOT RESEARCHED` |
| Zapier / Make / n8n | FUTURE_CANDIDATE | Automation hooks or user-configured integration | Customer configuration, signed webhook and least-privilege scope | `PROPOSED — NOT RESEARCHED` |
| Google Analytics 4 | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Authorized property metrics | Google project, property permission, OAuth scopes, quota | `PROPOSED — NOT RESEARCHED` |
| Google Search Console | OFFICIAL_API_READ_SYNC; FILE_IMPORT_EXPORT | Authorized property metrics | Verified property access and OAuth scopes | `PROPOSED — NOT RESEARCHED` |
| Provider-native analytics | OFFICIAL_API_READ_SYNC | Metrics for a connected provider object | Same provider-specific access and verification as source connector | `PROPOSED — NOT RESEARCHED` |

## Verification record required before implementation/claims

For each selected integration, record: official documentation URL and check date; provider API/product/version; app registration and review; allowed scopes; account/content eligibility; exact supported operations; format/media limits; quotas/rate limits; token refresh/revocation; webhook/polling model; provider error mapping; retry/idempotency/reconciliation behavior; data retention; test account evidence; production smoke-test evidence; owner and runbook. Status path: `PROPOSED → RESEARCHED → DEV_ACCESS → IMPLEMENTED → PROVIDER_APPROVED → PRODUCTION_VERIFIED`. An operation may remain manual even when some read API exists.

## Cross-provider security and behavior

- Request minimal scopes and show the organization which account and permissions are connected.
- Encrypt credentials or use a managed secret reference; redact them from logs and support tooling.
- Re-check connection, tenant authorization, approval, and capability before each action.
- Keep provider IDs and sanitized attempt data; never equate queue acknowledgement with provider success.
- Use rate-aware retries, idempotency, reconciliation, and a visible reconnect/unsupported state.
- Apply consent and retention rules to messages, contacts, analytics, and uploaded assets.
