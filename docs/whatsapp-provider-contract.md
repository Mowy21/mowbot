# WhatsApp provider contract

## Goal

The MowBot dashboard should offer one consistent Connect WhatsApp experience while the server communicates with the selected provider. YCloud is the first candidate, not a hard-coded dependency.

The connection flow must support WhatsApp Business Coexistence when the business, phone number, Meta account and provider onboarding flow are eligible. MowBot must never promise eligibility before the provider/Meta flow confirms it.

## Connection lifecycle

1. An authenticated workspace owner/admin starts connection from the MowBot dashboard.
2. The server checks permission and creates a short-lived connection attempt associated with that workspace.
3. The selected provider creates or returns its hosted onboarding URL/session.
4. The browser redirects or opens the provider/Meta authorization experience.
5. The provider reports completion through a verified callback/webhook.
6. The server validates the event, maps the external account to the original connection attempt, and updates the connection status.
7. MowBot displays connected, pending, action-required, disconnected or error states.

Do not accept a workspace ID from a callback as proof of ownership. Use an unguessable, expiring, single-use state value created server-side.

## Normalized contract

The app should work with normalized types rather than YCloud-specific request/response bodies. The TypeScript contract lives in src/lib/integrations/whatsapp/types.ts.

Provider-specific code is responsible for creating onboarding sessions/URLs; verifying webhook authenticity using the provider's documented method; translating provider webhook payloads into normalized events; sending messages and translating provider errors; and reporting capabilities only when confirmed by provider documentation/account configuration.

## Coexistence requirements

- Treat coexistence as a capability/status returned by the provider, not an assumption based on the phone number alone.
- Preserve the business's ability to continue using the WhatsApp Business mobile app when the official coexistence flow confirms it.
- Represent unsupported/ineligible accounts clearly and provide a safe next step.
- Test inbound messages, API-originated outbound messages, app-originated messages and synchronization behavior before launch.
- Do not assume group chat synchronization or feature parity with the mobile app.
- Do not implement unofficial QR/session automation as a substitute for the official onboarding process.

## Webhook processing

- Verify authenticity before parsing events into business actions.
- Apply request-size and rate limits.
- Persist event IDs and process idempotently.
- Acknowledge promptly; process longer AI work asynchronously.
- Resolve the tenant through the server-created connection mapping, never from untrusted payload fields alone.
- Record failures without logging access tokens, message secrets or unnecessary personal data.

## Launch gate

Do not ship the production connect button until YCloud confirms partner approval and permitted SaaS/reseller model; API access and onboarding method available to MowBot; coexistence support for the intended customer onboarding flow; channel limits, pricing, support and applicable Meta fees; webhook authentication and event coverage; and whether each customer needs a separate provider account or can be onboarded under the partner account.

Until then, use a clearly labelled development placeholder and mock adapter only.
