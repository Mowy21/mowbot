"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

async function getInboxContext() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (error || !userId) return null;

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);
  const membership = memberships?.[0];
  if (membershipError || !membership || !["owner", "admin", "agent"].includes(membership.role)) return null;

  return { supabase, userId, workspaceId: membership.workspace_id };
}

export async function updateConversationStatus(formData: FormData): Promise<void> {
  const id = String(formData.get("conversationId") ?? "").trim();
  const status = String(formData.get("status") ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(id) || !["open", "pending", "closed"].includes(status)) return;

  const context = await getInboxContext();
  if (!context) return;

  const { error } = await context.supabase
    .from("conversations")
    .update({ status, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("workspace_id", context.workspaceId);

  if (error) return;
  revalidatePath("/app/inbox");
  revalidatePath("/app");
}

export async function assignConversationToMe(formData: FormData): Promise<void> {
  const id = String(formData.get("conversationId") ?? "").trim();
  if (!/^[0-9a-f-]{36}$/i.test(id)) return;

  const context = await getInboxContext();
  if (!context) return;

  const { error } = await context.supabase
    .from("conversations")
    .update({ assigned_user_id: context.userId, updated_at: new Date().toISOString() })
    .eq("id", id)
    .eq("workspace_id", context.workspaceId);

  if (error) return;
  revalidatePath("/app/inbox");
}
