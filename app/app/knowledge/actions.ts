"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type KnowledgeActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

async function getManagerContext() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) return { error: "Tu sesión ha caducado. Vuelve a iniciar sesión." } as const;

  const { data: memberships, error } = await supabase.from("workspace_members")
    .select("workspace_id, role").eq("user_id", userId).limit(1);
  const membership = memberships?.[0];
  if (error || !membership) return { error: "No encontramos tu espacio de trabajo." } as const;
  if (membership.role !== "owner" && membership.role !== "admin") return { error: "No tienes permisos para modificar este contenido." } as const;
  return { supabase, userId, workspaceId: membership.workspace_id } as const;
}

export async function createKnowledgeSource(
  _previousState: KnowledgeActionState,
  formData: FormData,
): Promise<KnowledgeActionState> {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "information").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (title.length < 2 || title.length > 180) return { status: "error", message: "El título debe tener entre 2 y 180 caracteres." };
  if (!content || content.length > 20000) return { status: "error", message: "El contenido es obligatorio y no puede superar 20 000 caracteres." };
  const allowedCategories = ["policies", "products", "shipping", "payments", "faq", "other"];
  if (!allowedCategories.includes(category)) return { status: "error", message: "Selecciona una categoría válida." };

  const context = await getManagerContext();
  if (!("supabase" in context) || !context.supabase) {
    return { status: "error", message: "error" in context && typeof context.error === "string" ? context.error : "No se pudo validar tu acceso." };
  }
  const supabase = context.supabase;

  const { error } = await supabase.from("knowledge_sources").insert({
    workspace_id: context.workspaceId, title, category, content, status: "draft", created_by: context.userId,
  });
  if (error) return { status: "error", message: "No se pudo guardar el contenido. Comprueba tus permisos e inténtalo de nuevo." };

  revalidatePath("/app/knowledge");
  revalidatePath("/app");
  return { status: "success", message: "Contenido guardado como borrador." };
}

export async function updateKnowledgeStatus(formData: FormData): Promise<void> {
  const id = String(formData.get("sourceId") ?? "").trim();
  const nextStatus = String(formData.get("nextStatus") ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(id) || !["draft", "active", "archived"].includes(nextStatus)) return;

  const context = await getManagerContext();
  if (!("supabase" in context) || !context.supabase) return;

  const supabase = context.supabase;
  const { data: source, error: lookupError } = await supabase.from("knowledge_sources")
    .select("status").eq("id", id).eq("workspace_id", context.workspaceId).maybeSingle();
  if (lookupError || !source) return;

  const allowedTransitions: Record<string, string[]> = {
    draft: ["active", "archived"],
    active: ["archived"],
    archived: ["draft"],
  };
  if (!allowedTransitions[source.status]?.includes(nextStatus)) return;

  const { error } = await supabase.from("knowledge_sources")
    .update({ status: nextStatus, updated_at: new Date().toISOString() })
    .eq("id", id).eq("workspace_id", context.workspaceId);
  if (error) return;

  revalidatePath("/app/knowledge");
  revalidatePath("/app/assistant");
  revalidatePath("/app");
}


export async function updateKnowledgeSource(
  _previousState: KnowledgeActionState,
  formData: FormData,
): Promise<KnowledgeActionState> {
  const id = String(formData.get("sourceId") ?? "").trim();
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (!/^[0-9a-f-]{36}$/i.test(id)) return { status: "error", message: "Documento no válido." };
  if (title.length < 2 || title.length > 180) return { status: "error", message: "El título debe tener entre 2 y 180 caracteres." };
  if (!content || content.length > 20000) return { status: "error", message: "El contenido es obligatorio y no puede superar 20 000 caracteres." };
  if (!["policies", "products", "shipping", "payments", "faq", "other", "information"].includes(category)) return { status: "error", message: "Selecciona una categoría válida." };

  const context = await getManagerContext();
  if (!("supabase" in context) || !context.supabase) {
    return { status: "error", message: "error" in context && typeof context.error === "string" ? context.error : "No se pudo validar tu acceso." };
  }

  const { data: current, error: lookupError } = await context.supabase.from("knowledge_sources")
    .select("id, version").eq("id", id).eq("workspace_id", context.workspaceId).maybeSingle();
  if (lookupError || !current) return { status: "error", message: "No encontramos ese documento en tu espacio." };

  const { error } = await context.supabase.from("knowledge_sources").update({
    title, category, content, version: current.version + 1, updated_at: new Date().toISOString(),
  }).eq("id", id).eq("workspace_id", context.workspaceId);
  if (error) return { status: "error", message: "No se pudo actualizar el documento. Inténtalo de nuevo." };

  revalidatePath("/app/knowledge");
  revalidatePath(`/app/knowledge/${id}`);
  revalidatePath("/app/assistant");
  return { status: "success", message: "Documento actualizado correctamente." };
}
