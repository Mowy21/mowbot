"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type KnowledgeActionState = {
  status: "idle" | "success" | "error";
  message: string;
};

export async function createKnowledgeSource(
  _previousState: KnowledgeActionState,
  formData: FormData,
): Promise<KnowledgeActionState> {
  const title = String(formData.get("title") ?? "").trim();
  const category = String(formData.get("category") ?? "information").trim();
  const content = String(formData.get("content") ?? "").trim();

  if (title.length < 2 || title.length > 180) {
    return { status: "error", message: "El título debe tener entre 2 y 180 caracteres." };
  }
  if (!content || content.length > 20000) {
    return { status: "error", message: "El contenido es obligatorio y no puede superar 20 000 caracteres." };
  }

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) return { status: "error", message: "Tu sesión ha caducado. Vuelve a iniciar sesión." };

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);

  if (membershipError || !memberships?.[0]) {
    return { status: "error", message: "No encontramos un espacio de trabajo vinculado a tu cuenta." };
  }

  const membership = memberships[0];
  if (membership.role !== "owner" && membership.role !== "admin") {
    return { status: "error", message: "Solo propietarios y administradores pueden añadir contenido." };
  }

  const { error } = await supabase.from("knowledge_sources").insert({
    workspace_id: membership.workspace_id,
    title,
    category: category || "information",
    content,
    status: "draft",
    created_by: userId,
  });

  if (error) {
    return { status: "error", message: "No se pudo guardar el contenido. Comprueba tus permisos e inténtalo de nuevo." };
  }

  revalidatePath("/app/knowledge");
  revalidatePath("/app");
  return { status: "success", message: "Contenido guardado como borrador." };
}
