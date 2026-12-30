import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createAdminClient } from "@/lib/supabase/admin";
import { checkWorkerRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

type YCloudEvent = {
  id?: string;
  type?: string;
  whatsappBusinessAccount?: {
    id?: string;
    updateEvent?: string;
    partnerCustomerId?: string;
  };
};

function isValidUuid(value: string) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

const MAX_WEBHOOK_BODY_BYTES = 256 * 1024;

async function readBodyWithLimit(request: Request): Promise<string | null> {
  const declaredLength = Number(request.headers.get("content-length") ?? 0);
  if (declaredLength > MAX_WEBHOOK_BODY_BYTES) return null;
  if (!request.body) return "";

  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_WEBHOOK_BODY_BYTES) {
        await reader.cancel();
        return null;
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const bytes = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }

  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes);
  } catch {
    return "";
  }
}

async function verifySignature(rawBody: string, header: string, secret: string) {
  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const [key, ...value] = part.trim().split("=");
      return [key, value.join("=")];
    }),
  );
  const timestamp = parts.t;
  const suppliedSignature = parts.s;

  if (
    !timestamp ||
    !suppliedSignature ||
    !/^\d{1,12}$/.test(timestamp) ||
    !/^[a-f0-9]{64}$/i.test(suppliedSignature)
  ) {
    return false;
  }

  const timestampMs = Number(timestamp) * 1000;
  if (!Number.isFinite(timestampMs) || Math.abs(Date.now() - timestampMs) > 5 * 60 * 1000) {
    return false;
  }

  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const signedPayload = timestamp + "." + rawBody;
  const signature = await crypto.subtle.sign("HMAC", key, new TextEncoder().encode(signedPayload));
  const expectedHex = Array.from(new Uint8Array(signature), (byte) => byte.toString(16).padStart(2, "0")).join("");

  const expected = Buffer.from(expectedHex, "hex");
  const supplied = Buffer.from(suppliedSignature, "hex");
  return expected.length === supplied.length && timingSafeEqual(expected, supplied);
}

export async function POST(request: Request) {
  const signingSecret = process.env.YCLOUD_WEBHOOK_SIGNING_SECRET;
  if (!signingSecret || !process.env.NEXT_PUBLIC_SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return NextResponse.json({ error: "Webhook no configurado." }, { status: 503 });
  }

  const rawBody = await readBodyWithLimit(request);
  if (rawBody === null) {
    return NextResponse.json({ error: "El payload supera el tamaño permitido." }, { status: 413 });
  }
  if (!rawBody) {
    return NextResponse.json({ error: "Payload vacío o codificación no válida." }, { status: 400 });
  }

  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.split(";")[0]?.trim().toLowerCase() !== "application/json") {
    return NextResponse.json({ error: "Se requiere un payload JSON." }, { status: 415 });
  }

  const signatureHeader = request.headers.get("YCloud-Signature") ?? "";
  if (!(await verifySignature(rawBody, signatureHeader, signingSecret))) {
    return NextResponse.json({ error: "Firma no válida." }, { status: 401 });
  }

  if (!(await checkWorkerRateLimit("ycloud-webhook"))) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Inténtalo nuevamente en un minuto." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  let event: YCloudEvent;
  try {
    event = JSON.parse(rawBody) as YCloudEvent;
  } catch {
    return NextResponse.json({ error: "Payload no válido." }, { status: 400 });
  }

  if (
    event.type !== "whatsapp.business_account.updated" ||
    typeof event.id !== "string" ||
    event.id.length < 6 ||
    event.id.length > 128 ||
    !event.whatsappBusinessAccount
  ) {
    return NextResponse.json({ received: true });
  }

  const account = event.whatsappBusinessAccount;
  const partnerCustomerId = account.partnerCustomerId;
  const wabaId = account.id;
  const updateEvent = account.updateEvent;

  if (
    typeof partnerCustomerId !== "string" ||
    !isValidUuid(partnerCustomerId) ||
    typeof wabaId !== "string" ||
    wabaId.length < 1 ||
    wabaId.length > 128
  ) {
    return NextResponse.json({ received: true });
  }
  if (
    updateEvent !== "PARTNER_ADDED" &&
    updateEvent !== "PARTNER_REMOVED" &&
    updateEvent !== "PARTNER_APP_UNINSTALLED"
  ) {
    return NextResponse.json({ received: true });
  }

  const supabase = createAdminClient();

  const { error: eventError } = await supabase.from("webhook_events").insert({
    provider: "ycloud",
    provider_event_id: event.id,
    workspace_id: partnerCustomerId,
    event_type: event.type,
    processing_status: "received",
  });

  if (eventError?.code === "23505") {
    return NextResponse.json({ received: true, duplicate: true });
  }
  if (eventError) {
    return NextResponse.json({ error: "No se pudo registrar el evento." }, { status: 500 });
  }

  if (updateEvent === "PARTNER_ADDED") {
    const { data: pending } = await supabase
      .from("channel_connections")
      .select("id")
      .eq("workspace_id", partnerCustomerId)
      .eq("provider", "ycloud")
      .eq("channel", "whatsapp")
      .in("status", ["pending", "disconnected", "action_required"])
      .limit(1)
      .maybeSingle();

    const result = pending
      ? await supabase
          .from("channel_connections")
          .update({
            status: "connected",
            external_account_id: wabaId,
            coexistence_confirmed: false,
            updated_at: new Date().toISOString(),
          })
          .eq("id", pending.id)
          .eq("workspace_id", partnerCustomerId)
      : await supabase.from("channel_connections").insert({
          workspace_id: partnerCustomerId,
          provider: "ycloud",
          channel: "whatsapp",
          status: "connected",
          external_account_id: wabaId,
          coexistence_confirmed: false,
          capabilities: [],
        });

    if (result.error) {
      await supabase
        .from("webhook_events")
        .delete()
        .eq("provider", "ycloud")
        .eq("provider_event_id", event.id);
      return NextResponse.json({ error: "No se pudo actualizar la conexión." }, { status: 500 });
    }
  } else {
    const { error } = await supabase
      .from("channel_connections")
      .update({ status: "disconnected", updated_at: new Date().toISOString() })
      .eq("workspace_id", partnerCustomerId)
      .eq("provider", "ycloud")
      .eq("channel", "whatsapp")
      .eq("external_account_id", wabaId);

    if (error) {
      await supabase
        .from("webhook_events")
        .delete()
        .eq("provider", "ycloud")
        .eq("provider_event_id", event.id);
      return NextResponse.json({ error: "No se pudo actualizar la conexión." }, { status: 500 });
    }
  }

  await supabase
    .from("webhook_events")
    .update({ processing_status: "processed", processed_at: new Date().toISOString() })
    .eq("provider", "ycloud")
    .eq("provider_event_id", event.id);

  return NextResponse.json({ received: true });
}
