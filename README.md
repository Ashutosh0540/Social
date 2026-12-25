# Nexyrium Social

**A Nexyrium product.**  
**Working category:** Social Media Operations Platform  
**Positioning:** The operating workspace for agencies, brands, and content teams.

Nexyrium Social is intended to connect the lifecycle of social-media work: client onboarding, briefs, asset collection, campaigns, content production, collaboration, approvals, publishing, engagement, analytics, and agency operations.

> Product name and positioning are working decisions. Confirm trademark, domain, and competitor-name clearance before legal launch.

## Repository status

This repository is the planned source of truth for product requirements, architecture, implementation, testing, and deployment. The starter documents intentionally distinguish **proposed**, **approved**, **implemented**, and **verified** decisions. Do not treat a proposal as implemented capability.

## Start here

1. Read [`AGENTS.md`](./AGENTS.md) before making changes.
2. Read [`docs/PRODUCT_THESIS.md`](./docs/PRODUCT_THESIS.md).
3. Read the [`docs/PRD.md`](./docs/PRD.md) v2.0 draft; customer validation and product-owner approval remain outstanding.
4. Read [`docs/PROJECT_STATUS.md`](./docs/PROJECT_STATUS.md) for the current phase.
5. Follow [`docs/DEVELOPMENT_WORKFLOW.md`](./docs/DEVELOPMENT_WORKFLOW.md).

## Proposed domain layout

The existing parent domain is `nexyrium.in`. Proposed subdomains:

- `social.nexyrium.in` — public product and marketing website.
- `app.social.nexyrium.in` — production application.
- `staging.social.nexyrium.in` — staging application.
- `api.social.nexyrium.in` — production API.
- `media.social.nexyrium.in` — public media delivery hostname, if needed.

These are proposals, not configured DNS records. Preserve all current website and email DNS records when changing DNS providers or nameservers.

## Current technical direction

- TypeScript across frontend and backend.
- Next.js for the web application; exact Cloudflare deployment mode must be validated before adoption.
- NestJS as the proposed API framework, subject to runtime compatibility testing.
- PostgreSQL as the authoritative relational database.
- Prisma as the proposed ORM.
- Cloudflare for DNS, edge security/CDN, and selected storage/compute services.
- GitHub for version control and pull-request workflow.

The modular monolith is the approved working approach. Runtime, framework deployment, database provider/ORM, identity, queue, and integration decisions remain provisional; see [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md), the ADRs, and [`docs/PROJECT_STATUS.md`](./docs/PROJECT_STATUS.md). No listed proposal means that capability has been implemented or verified.
