"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type AssistantActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function saveAssistantConfiguration(
  _previousState: AssistantActionState,
  formData: FormData,
): Promise<AssistantActionState> {
  const name = String(formData.get("name") ?? "").trim();
  const tone = String(formData.get("tone") ?? "").trim();
  const instructions = String(formData.get("instructions") ?? "").trim();
  const handoffEnabled = formData.get("human_handoff_enabled") === "on";

  if (name.length < 2 || name.length > 80) {
    return { status: "error", message: "El nombre debe tener entre 2 y 80 caracteres." };
  }
  if (instructions.length > 6000) {
    return { status: "error", message: "Las instrucciones no pueden superar 6 000 caracteres." };
  }
  const allowedTones = ["friendly_professional", "professional", "warm", "concise"];
  if (!allowedTones.includes(tone)) {
    return { status: "error", message: "Selecciona un tono válido." };
  }

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) {
    return { status: "error", message: "Tu sesión ha caducado. Vuelve a iniciar sesión." };
  }

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);
  const membership = memberships?.[0];
  if (membershipError || !membership) {
    return { status: "error", message: "No encontramos tu espacio de trabajo." };
  }
  if (membership.role !== "owner" && membership.role !== "admin") {
    return { status: "error", message: "Solo propietarios y administradores pueden configurar el asistente." };
  }

  const { data: existing, error: lookupError } = await supabase
    .from("assistants")
    .select("id")
    .eq("workspace_id", membership.workspace_id)
    .maybeSingle();
  if (lookupError) {
    return { status: "error", message: "No pudimos consultar la configuración actual." };
  }

  const values = {
    workspace_id: membership.workspace_id,
    name,
    tone,
    instructions,
    human_handoff_enabled: handoffEnabled,
    is_enabled: false,
    updated_at: new Date().toISOString(),
  };

  const result = existing
    ? await supabase.from("assistants").update(values).eq("id", existing.id).eq("workspace_id", membership.workspace_id)
    : await supabase.from("assistants").insert(values);

  if (result.error) {
    return { status: "error", message: "No se pudo guardar la configuración. Comprueba tus permisos e inténtalo de nuevo." };
  }

  revalidatePath("/app/assistant");
  revalidatePath("/app");
  return { status: "success", message: "Configuración guardada como borrador. El asistente continúa desactivado." };
}
