# ADR-0005: Queue and background work

- **Status:** Proposed; queue unselected.
- **Date:** 2026-12-24

## Proposal

Use one primary durable queue model. Candidate A: Cloudflare Queues for Worker-native deployment. Candidate B: managed Redis plus BullMQ for a Node/NestJS worker. Candidate C: another managed queue if it provides required delivery, delay, retry, and operational semantics. Do not run multiple queues without a distinct documented use case.

Persist business intent and state in PostgreSQL before enqueueing; use an outbox or equivalent reliable dispatch. Consumers reload current records, verify tenant/approval/capability, and use idempotency keys. Keep retryable, terminal, unknown/reconciliation, and dead-letter states visible. Queue delivery is at least once unless proven otherwise and must be treated as duplicate-prone.

## Alternatives

Cloudflare Queues; Redis/BullMQ; managed cloud queue; database polling for low-volume early work.

## Consequences and validation

Provider rate limits and long delays may require scheduling records plus delayed jobs, not timer-only logic. Test duplicate delivery, poison messages, throttling, outage, replay, ordering assumptions, and operational inspection. Avoid session locks as a correctness mechanism across pooled DB connections.

## Human decision

Choose queue after runtime and provider schedule requirements are known.
