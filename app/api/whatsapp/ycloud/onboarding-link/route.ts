import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { checkWorkerRateLimit } from "@/lib/rate-limit";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) {
    return NextResponse.json({ error: "No se pudo verificar el origen de la solicitud." }, { status: 403 });
  }
  try {
    if (new URL(origin).origin !== new URL(request.url).origin) {
      return NextResponse.json({ error: "Solicitud de origen no permitido." }, { status: 403 });
    }
  } catch {
    return NextResponse.json({ error: "Origen no válido." }, { status: 403 });
  }

  const apiKey = process.env.YCLOUD_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "La integración de YCloud todavía no está configurada en el servidor." },
      { status: 503 },
    );
  }

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;

  if (authError || !userId) {
    return NextResponse.json({ error: "Tu sesión ha caducado. Vuelve a iniciar sesión." }, { status: 401 });
  }

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);

  const membership = memberships?.[0];
  if (membershipError || !membership) {
    return NextResponse.json({ error: "No encontramos tu espacio de trabajo." }, { status: 404 });
  }
  if (membership.role !== "owner" && membership.role !== "admin") {
    return NextResponse.json({ error: "Solo propietarios y administradores pueden conectar WhatsApp." }, { status: 403 });
  }

  if (!(await checkWorkerRateLimit(`onboarding:${userId}`, 24))) {
    return NextResponse.json(
      { error: "Has solicitado demasiados enlaces. Espera un minuto antes de intentarlo nuevamente." },
      { status: 429, headers: { "Retry-After": "60" } },
    );
  }

  const workspaceId = membership.workspace_id;
  const { data: current, error: lookupError } = await supabase
    .from("channel_connections")
    .select("id, status")
    .eq("workspace_id", workspaceId)
    .eq("provider", "ycloud")
    .eq("channel", "whatsapp")
    .in("status", ["connected", "pending"])
    .limit(1)
    .maybeSingle();

  if (lookupError) {
    return NextResponse.json({ error: "No pudimos consultar el estado del canal." }, { status: 500 });
  }
  if (current?.status === "connected") {
    return NextResponse.json({ error: "Este espacio de trabajo ya tiene un WhatsApp conectado." }, { status: 409 });
  }

  if (current?.id) {
    const { error } = await supabase
      .from("channel_connections")
      .update({ status: "pending", updated_at: new Date().toISOString() })
      .eq("id", current.id)
      .eq("workspace_id", workspaceId);
    if (error) {
      return NextResponse.json({ error: "No pudimos preparar la conexión." }, { status: 500 });
    }
  } else {
    const { error } = await supabase.from("channel_connections").insert({
      workspace_id: workspaceId,
      provider: "ycloud",
      channel: "whatsapp",
      status: "pending",
      coexistence_confirmed: false,
      capabilities: [],
    });
    if (error) {
      return NextResponse.json({ error: "No pudimos preparar la conexión." }, { status: 500 });
    }
  }

  let ycloudResponse: Response;
  try {
    ycloudResponse = await fetch("https://api.ycloud.com/v2/partner/embeddedSignup/links", {
      method: "POST",
      headers: {
        "X-API-Key": apiKey,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        partnerCustomerId: workspaceId,
        onboardingType: "WHATSAPP_BUSINESS_PLATFORM",
        locale: "es_ES",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15_000),
    });
  } catch {
    return NextResponse.json({ error: "No pudimos comunicarnos con YCloud. Inténtalo nuevamente." }, { status: 502 });
  }

  const result = (await ycloudResponse.json().catch(() => null)) as
    | { onboardingUrl?: string; expiresAt?: number }
    | null;

  if (!ycloudResponse.ok || !result?.onboardingUrl) {
    return NextResponse.json(
      { error: "YCloud no pudo crear el enlace de conexión. Revisa la configuración de Tech Partner en YCloud." },
      { status: 502 },
    );
  }

  let onboardingUrl: URL;
  try {
    onboardingUrl = new URL(result.onboardingUrl);
  } catch {
    return NextResponse.json({ error: "YCloud devolvió un enlace de conexión no válido." }, { status: 502 });
  }
  if (onboardingUrl.origin !== "https://connect.ycloud.com") {
    return NextResponse.json({ error: "YCloud devolvió un dominio de conexión no reconocido." }, { status: 502 });
  }

  return NextResponse.json(
    {
      onboardingUrl: onboardingUrl.toString(),
      expiresAt: result.expiresAt ?? null,
    },
    { headers: { "Cache-Control": "no-store, max-age=0" } },
  );
}
