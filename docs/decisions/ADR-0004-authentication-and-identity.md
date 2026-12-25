# ADR-0004: Authentication and identity

- **Status:** Proposed; identity provider unselected.
- **Date:** 2026-12-24

## Proposal

Use a vetted identity provider or a well-supported framework with secure session management; do not build password cryptography or OAuth protocol handling from scratch. Keep product authorization, organization/workspace membership, role grants, and client portal access in the domain model even if an identity vendor provides organizations or roles. Use secure, HTTP-only, same-site cookies for browser sessions where architecture permits; define CSRF, session expiry/revocation, MFA/admin policy, account recovery, and provider outage behavior.

Client reviewer access should use named identity when validated; any anonymous review link must be high-entropy, hashed at rest, scoped, expiring, revocable, rate-limited, and auditable.

## Alternatives

Managed identity provider; framework-native identity with established libraries; custom auth (not recommended absent a justified requirement).

## Consequences and validation

Evaluate tenant model fit, India/global region and privacy needs, SSO/MFA, invitation flow, client identities, data export/deletion, service reliability, pricing, and lock-in. Verify identity claims server-side and never trust client organization identifiers.

## Human decision

Select provider/session strategy and client reviewer identity requirements after customer and privacy validation.
