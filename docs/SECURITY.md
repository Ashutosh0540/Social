# Security, privacy, and trust baseline

**Status:** Initial baseline; requires a formal threat model and security review before production.

## Non-negotiables
- Server-side organization and workspace authorization on every protected operation.
- No trust in client-supplied organization IDs without membership checks.
- Secure password/session handling or a vetted identity provider.
- OAuth state validation and secure token lifecycle.
- Encrypt provider tokens and sensitive secrets at rest; restrict access.
- Never expose secrets in frontend bundles, logs, screenshots, or error responses.
- Validate file type, size, ownership, and access before accepting or serving media.
- Use short-lived signed URLs for private assets.
- Rate-limit authentication, invitation, upload, and public-link endpoints.
- Audit role changes, approvals, publishing, exports, and sensitive actions.
- Separate production and non-production credentials/data.
- Require backups and test restoration.

## Multi-tenant controls
- Establish tenant scope from authenticated membership.
- Test cross-tenant reads, writes, search, exports, background jobs, and media links.
- Consider PostgreSQL Row-Level Security as defense in depth, not a replacement for application authorization.
- Ensure background jobs carry verified tenant context.

## Client review links
- Use high-entropy, revocable tokens.
- Scope each link to the smallest required resource/action.
- Set expiration and rate limits.
- Do not expose internal notes or unrelated client records.
- Record who acted when identity is known; distinguish anonymous link actions.

## AI and customer data
- Tenant isolation applies to retrieval and prompt context.
- Do not use customer content for shared model training by default.
- Respect user permissions when retrieving files or messages.
- Record AI model/provider, relevant source references, and consequential actions where appropriate.
- Human approval is required for consequential publishing, spending, client communication, or permission changes unless the customer explicitly configures a governed policy.

## Launch gate
Complete a threat model, dependency scan, authorization tests, upload security tests, secrets review, backup/restore test, privacy-policy review, and incident-response plan before production customer data is accepted.
