# MowBot implementation status

This file distinguishes implemented code from planned integrations.

## In repository

- Next.js + TypeScript dashboard prototype.
- Initial multi-tenant domain and security architecture.
- Provider-neutral WhatsApp integration contract.
- Initial PostgreSQL/Supabase schema with RLS policies.
- Local setup wizard prototype (browser-local draft only).

## Not yet production-ready

- Authentication and account recovery.
- Trusted workspace provisioning and membership invitations.
- Database client and migration execution.
- Server-side authorization tests and RLS isolation tests.
- Durable knowledge ingestion, search and retrieval.
- AI model/provider integration, usage controls and hallucination safeguards.
- YCloud partner approval, credentials and provider adapter.
- Verified webhooks, queue/retry processing and idempotent message delivery.
- Billing, terms, privacy policy, deletion/export workflows and monitoring.

## Acceptance gates before real customers

1. A user cannot read or mutate another workspace's records (automated tests).
2. Workspace creation and owner membership are atomic and server-authorized.
3. No service-role or provider secret is exposed to the browser.
4. Webhooks are authenticated, idempotent, rate-limited and observable.
5. Coexistence eligibility and supported capabilities are confirmed by the official provider flow.
6. Human handoff pauses the assistant reliably and can be audited.
7. Privacy, retention, deletion and incident-response procedures are documented.

## Local preview

Run `npm install` and `npm run dev`, then open `/setup` to try the onboarding draft. The setup wizard saves only to the current browser's local storage. It is not account-backed and must not be used for real customer data.
