"use server";

import { cookies } from "next/headers";
import { createClient } from "@/lib/supabase/server";

type ResetResult = {
  ok: boolean;
  message: string;
};

export async function completePasswordReset(input: unknown): Promise<ResetResult> {
  const cookieStore = await cookies();
  const recoveryUserId = cookieStore.get("mowbot_password_recovery")?.value;
  if (!recoveryUserId) {
    return { ok: false, message: "El enlace de recuperación venció. Solicita uno nuevo desde el inicio de sesión." };
  }

  if (typeof input !== "string" || input.length < 8 || input.length > 128) {
    return { ok: false, message: "La contraseña debe tener entre 8 y 128 caracteres." };
  }

  const supabase = await createClient();
  const { data, error: authError } = await supabase.auth.getClaims();
  const userId = data?.claims?.sub;
  if (authError || !userId || recoveryUserId !== userId) {
    return { ok: false, message: "La sesión de recuperación no es válida. Solicita un enlace nuevo." };
  }

  const { error } = await supabase.auth.updateUser({ password: input });
  if (error) {
    return { ok: false, message: "No se pudo actualizar la contraseña. Solicita un enlace nuevo e inténtalo otra vez." };
  }

  cookieStore.set("mowbot_password_recovery", "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/reset-password",
    maxAge: 0,
  });
  await supabase.auth.signOut();

  return { ok: true, message: "Contraseña actualizada. Ya puedes iniciar sesión con tu nueva contraseña." };
}
