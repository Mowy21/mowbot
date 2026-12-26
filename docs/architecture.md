# MowBot architecture (initial)

## Product boundary

MowBot is a multi-tenant SaaS. A tenant represents one business workspace. A user may belong to one or more workspaces through an explicit membership record.

The platform owns workspace setup and business knowledge; AI assistant configuration and conversation orchestration; inbox, human handoff, analytics and product experience; and provider-independent integration contracts. External providers own channel connectivity and transport. YCloud is the first WhatsApp provider candidate, subject to partner approval, commercial terms and technical validation.

## Core rules

1. Every business-owned record carries a tenant/workspace identifier.
2. The backend derives the active tenant from the authenticated user's verified membership. Never trust a tenant ID supplied by the browser without checking membership.
3. Enforce tenant isolation in database queries and, when supported by the chosen database, database-level row security.
4. Provider credentials and tokens are server-only. Never expose them to browser code or commit them to Git.
5. Webhooks are untrusted until their provider-specific authenticity check succeeds.
6. Webhook processing must be idempotent. Persist provider event IDs and reject duplicate processing.
7. Keep provider-specific payloads inside adapters. The rest of MowBot consumes normalized events.
8. Store only the minimum customer/message data needed, with retention and deletion controls.

## Initial domain model

- User: authenticated person.
- Workspace: one business account/tenant.
- Membership: user-to-workspace relationship and role.
- BusinessProfile: business details, policies and operating information.
- KnowledgeSource: text or structured content supplied by the business, with status and version.
- Assistant: instructions, tone, language and behavior for a workspace.
- ChannelConnection: provider, channel type, external account identifiers, status and capabilities.
- Contact: customer identity scoped to a workspace.
- Conversation: customer thread scoped to a workspace and channel connection.
- Message: normalized inbound/outbound message.
- WebhookEvent: provider event ID, processing status and timestamps for idempotency/audit.

## Suggested workspace roles

- owner: full workspace control, billing and channel management.
- admin: manage business settings, knowledge, assistants and inbox.
- agent: handle conversations and handoffs.
- analyst: read-only access to permitted analytics.

Start with the smallest role set needed for the first release. Enforce permissions on the server, not only by hiding UI controls.

## Initial implementation order

1. Domain types and tenant-aware service boundaries.
2. Authentication and workspace membership.
3. Database schema and tenant isolation tests.
4. Business knowledge management.
5. Assistant orchestration with a provider-independent interface.
6. WhatsApp provider adapter and verified webhook pipeline.
7. Human handoff and operational controls.

This document describes intended architecture, not features already implemented.
