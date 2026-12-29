"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

const allowedCategories = [
  "Comercio minorista",
  "Restaurantes y alimentos",
  "Servicios profesionales",
  "Belleza y bienestar",
  "Educación",
  "Salud",
  "Tecnología",
  "Otro",
];
const allowedTimezones = [
  "America/Lima",
  "America/Bogota",
  "America/Mexico_City",
  "America/Santiago",
  "America/Argentina/Buenos_Aires",
  "Europe/Madrid",
];

type ProfileInput = {
  business_name: string;
  category: string;
  description: string;
  location: string;
  business_hours: string;
  timezone: string;
};

function readText(value: unknown, maxLength: number): string | null {
  if (typeof value !== "string") return null;
  const clean = value.trim();
  return clean.length <= maxLength ? clean : null;
}

export async function updateBusinessProfile(input: unknown): Promise<{ ok: boolean; message: string }> {
  if (!input || typeof input !== "object") {
    return { ok: false, message: "Los datos enviados no son válidos." };
  }

  const raw = input as Record<string, unknown>;
  const business_name = readText(raw.business_name, 120);
  const category = readText(raw.category, 80);
  const description = readText(raw.description, 2000);
  const location = readText(raw.location, 240);
  const business_hours = readText(raw.business_hours, 500);
  const timezone = readText(raw.timezone, 80);

  if (!business_name || business_name.length < 1) return { ok: false, message: "El nombre comercial es obligatorio y admite hasta 120 caracteres." };
  if (category === null || (category !== "" && !allowedCategories.includes(category))) return { ok: false, message: "Selecciona una categoría válida." };
  if (description === null || location === null || business_hours === null) return { ok: false, message: "Uno de los campos supera el límite permitido." };
  if (!timezone || !allowedTimezones.includes(timezone)) return { ok: false, message: "Selecciona una zona horaria válida." };

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) return { ok: false, message: "Tu sesión ha caducado. Vuelve a iniciar sesión." };

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);
  const membership = memberships?.[0];
  if (membershipError || !membership) return { ok: false, message: "No encontramos tu espacio de trabajo." };
  if (membership.role !== "owner" && membership.role !== "admin") {
    return { ok: false, message: "Solo propietarios y administradores pueden modificar el perfil." };
  }

  const values: ProfileInput = { business_name, category, description, location, business_hours, timezone };
  const { data, error } = await supabase
    .from("business_profiles")
    .update(values)
    .eq("workspace_id", membership.workspace_id)
    .select("workspace_id")
    .maybeSingle();

  if (error || !data) return { ok: false, message: "No se pudo guardar el perfil. Comprueba tus permisos e inténtalo de nuevo." };

  revalidatePath("/app/settings");
  revalidatePath("/app");
  return { ok: true, message: "Cambios guardados correctamente." };
}
