# ADR-0002: Runtime and application hosting

- **Status:** Proposed; decision gate for Phase 01.
- **Date:** 2026-12-24
- **Context:** Product direction approves a modular monolith. Next.js and NestJS are proposed, but no code or compatibility spike exists.

## Proposal

Keep domain modules portable TypeScript. Evaluate a conventional Node-compatible deployment for the Next.js web app and NestJS API as the initial baseline; keep one logical modular monolith and add a separate worker process only for durable asynchronous work. Evaluate Cloudflare Workers/vinext as a deployment option through a proof that exercises required Next.js features, API dependencies, database access, authentication, media, logs, preview, and rollback.

Do not treat Cloudflare Node API compatibility as proof that NestJS and every dependency run correctly. Do not adopt vinext for production until its beta compatibility and project-specific feature set are accepted.

## Alternatives

1. Next.js + NestJS on Node-compatible managed hosting; Cloudflare for DNS/edge/R2.
2. Next.js via vinext and API/worker on Cloudflare Workers.
3. Static Next.js frontend with separately hosted API.
4. Single full-stack Next.js server with modular domain packages, if NestJS adds no value.

## Consequences and validation

This proposal favors predictable Node semantics while preserving a Cloudflare path. It may introduce more than one deployment product. Spike cost, cold starts, runtime limits, observability, vendor cost, preview isolation, and rollback. Record exact framework versions and feature tests before approval.

## Human decision

Choose hosting/runtime and whether Next.js and NestJS remain separate frameworks after Phase 00 validation and a bounded Phase 01 spike.
