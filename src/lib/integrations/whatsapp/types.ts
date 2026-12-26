/**
 * Provider-neutral WhatsApp integration contract.
 * This defines an application boundary only; it does not call YCloud or Meta.
 */

export type WhatsAppConnectionStatus =
  | "pending"
  | "connected"
  | "action_required"
  | "disconnected"
  | "error";

export type WhatsAppCapability =
  | "business_app_coexistence"
  | "inbound_messages"
  | "outbound_messages"
  | "media_messages"
  | "message_statuses";

export interface WhatsAppConnection {
  id: string;
  workspaceId: string;
  provider: string;
  status: WhatsAppConnectionStatus;
  externalAccountId?: string;
  phoneNumberId?: string;
  displayPhoneNumber?: string;
  capabilities: WhatsAppCapability[];
  createdAt: string;
  updatedAt: string;
}

export interface StartConnectionInput {
  workspaceId: string;
  /** Short-lived opaque state generated and stored by MowBot's server. */
  state: string;
  /** Return URL must be selected and validated by the server. */
  redirectUri: string;
}

export interface ConnectionSession {
  authorizationUrl: string;
  expiresAt?: string;
}

export interface NormalizedWhatsAppMessage {
  providerMessageId: string;
  from: string;
  to?: string;
  timestamp: string;
  text?: string;
  type: "text" | "image" | "audio" | "video" | "document" | "location" | "interactive" | "unknown";
  media?: { id?: string; mimeType?: string; filename?: string };
}

export type WhatsAppProviderEvent =
  | {
      id: string;
      type: "message.received";
      connectionExternalId: string;
      occurredAt: string;
      message: NormalizedWhatsAppMessage;
    }
  | {
      id: string;
      type: "message.status";
      connectionExternalId: string;
      occurredAt: string;
      providerMessageId: string;
      status: "sent" | "delivered" | "read" | "failed";
    }
  | {
      id: string;
      type: "connection.updated";
      connectionExternalId: string;
      occurredAt: string;
      status: WhatsAppConnectionStatus;
      capabilities?: WhatsAppCapability[];
    };

export interface SendWhatsAppTextInput {
  connectionId: string;
  recipient: string;
  text: string;
  idempotencyKey: string;
}

export interface SendWhatsAppMessageResult {
  providerMessageId: string;
  acceptedAt: string;
}

/** Implement this in a server-only provider adapter, never in client components. */
export interface WhatsAppProviderAdapter {
  readonly provider: string;
  startConnection(input: StartConnectionInput): Promise<ConnectionSession>;
  verifyWebhook(request: Request): Promise<boolean>;
  parseWebhook(request: Request): Promise<WhatsAppProviderEvent[]>;
  sendText(input: SendWhatsAppTextInput): Promise<SendWhatsAppMessageResult>;
}
