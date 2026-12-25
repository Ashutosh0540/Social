# Environments and domains

**Status:** Proposed naming. Confirm DNS availability and preserve existing records.

## Environments

### Local development
- Runs on the developer machine.
- Uses local/test credentials and synthetic data.
- Example: `http://localhost:3000` for web.

### Preview
- Temporary deployment per pull request/branch where supported.
- Uses isolated test services or safe mocks.
- Never uses production secrets or customer data.

### Staging
- Stable pre-production environment.
- Uses separate database, storage bucket, OAuth app credentials where possible, email sandbox, and test social accounts.
- Used for end-to-end and beta acceptance testing.

### Production
- Customer-facing environment.
- Separate secrets, database, storage, OAuth apps, backups, monitoring, and access controls.
- Deploy only reviewed and verified releases.

## Proposed subdomains

- `social.nexyrium.in` — public product marketing site.
- `app.social.nexyrium.in` — production application.
- `staging.social.nexyrium.in` — staging application.
- `api.social.nexyrium.in` — production API.
- `media.social.nexyrium.in` — media delivery custom hostname if required.

Preview can initially use the hosting provider's generated preview URL; do not create a wildcard DNS setup until its need is clear.

## DNS migration safety

Before changing nameservers:
1. Export or document all existing DNS records.
2. Identify website A/AAAA/CNAME records.
3. Identify MX, SPF, DKIM, DMARC, verification, and other email records.
4. Recreate and verify existing records at the new DNS provider.
5. Change nameservers only after a second-person/review check where possible.
6. Verify website and inbound/outbound email after propagation.

Do not transfer the domain registrar merely to use Cloudflare DNS. Registrar transfer and DNS hosting are separate decisions.
