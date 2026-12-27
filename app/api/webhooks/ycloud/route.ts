import { NextResponse } from "next/server";
import { timingSafeEqual } from "node:crypto";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";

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

async function verifySignature(rawBody: string, header: string, secret: string) {
  const parts = Object.fromEntries(
    header.split(",").map((part) => {
      const [key, ...value] = part.trim().split("=");
      return [key, value.join("=")];
    }),
  );
  const timestamp = parts.t;
  const suppliedSignature = parts.s;

  if (!timestamp || !suppliedSignature || !/^\d+$/.test(timestamp) || !/^[a-f0-9]+$/i.test(suppliedSignature)) {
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
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!signingSecret || !supabaseUrl || !serviceRoleKey) {
    return NextResponse.json({ error: "Webhook no configurado." }, { status: 503 });
  }

  const rawBody = await request.text();
  const signatureHeader = request.headers.get("YCloud-Signature") ?? "";
  if (!(await verifySignature(rawBody, signatureHeader, signingSecret))) {
    return NextResponse.json({ error: "Firma no válida." }, { status: 401 });
  }

  let event: YCloudEvent;
  try {
    event = JSON.parse(rawBody) as YCloudEvent;
  } catch {
    return NextResponse.json({ error: "Payload no válido." }, { status: 400 });
  }

  if (
    event.type !== "whatsapp.business_account.updated" ||
    !event.id ||
    !event.whatsappBusinessAccount
  ) {
    return NextResponse.json({ received: true });
  }

  const account = event.whatsappBusinessAccount;
  const partnerCustomerId = account.partnerCustomerId;
  const wabaId = account.id;
  const updateEvent = account.updateEvent;

  if (!partnerCustomerId || !isValidUuid(partnerCustomerId) || !wabaId) {
    return NextResponse.json({ received: true });
  }
  if (updateEvent !== "PARTNER_ADDED" && updateEvent !== "PARTNER_REMOVED") {
    return NextResponse.json({ received: true });
  }

  const supabase = createSupabaseClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });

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
