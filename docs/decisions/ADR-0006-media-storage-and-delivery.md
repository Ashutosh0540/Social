# ADR-0006: Media storage and delivery

- **Status:** Proposed; storage and processing vendors unselected.
- **Date:** 2026-12-24

## Proposal

Store binary media in private object storage; store tenant ownership, object key, checksum, type, size, lifecycle, and access metadata in PostgreSQL. Cloudflare R2 is the preferred candidate, subject to access-control, lifecycle, upload, delivery, cost, and deployment validation. Issue short-lived authorized access for private media. Validate content type and size from bytes/metadata, not filename alone; consider malware scanning and safe image/video processing.

## Alternatives

Cloudflare R2; another managed object store; database blobs (not recommended for this workload); externally linked media with explicit provenance.

## Consequences and validation

Define private versus public media, upload limits, resumability, virus scanning, transformations, CDN cache policy, signed URL lifetime, deletion/retention, orphan cleanup, and per-tenant quotas. Never make a private object public by default.

## Human decision

Approve storage, processing, and delivery model after expected media formats, sizes, privacy needs, and cost are validated.
