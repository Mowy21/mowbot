"use client";

import { FormEvent, useState } from "react";
import { createClient } from "@/lib/supabase/client";

type Profile = {
  business_name: string;
  category: string;
  description: string;
  location: string;
  business_hours: string;
  timezone: string;
};

const categories = [
  "Comercio minorista",
  "Restaurantes y alimentos",
  "Servicios profesionales",
  "Belleza y bienestar",
  "Educación",
  "Salud",
  "Tecnología",
  "Otro",
];

export default function BusinessProfileForm({
  workspaceId,
  initialProfile,
  canEdit,
}: {
  workspaceId: string;
  initialProfile: Profile;
  canEdit: boolean;
}) {
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile(current => ({ ...current, [key]: value }));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canEdit || busy) return;
    setBusy(true);
    setFeedback(null);

    try {
      const supabase = createClient();
      const { data: authData, error: authError } = await supabase.auth.getUser();
      if (authError || !authData.user) throw new Error("Tu sesión expiró. Vuelve a iniciar sesión.");

      const { data: membership, error: membershipError } = await supabase
        .from("workspace_members")
        .select("role")
        .eq("workspace_id", workspaceId)
        .eq("user_id", authData.user.id)
        .maybeSingle();

      if (membershipError || !membership || !["owner", "admin"].includes(membership.role)) {
        throw new Error("No tienes permisos para modificar este perfil.");
      }

      const { error } = await supabase
        .from("business_profiles")
        .update({
          business_name: profile.business_name.trim(),
          category: profile.category,
          description: profile.description.trim(),
          location: profile.location.trim(),
          business_hours: profile.business_hours.trim(),
          timezone: profile.timezone,
        })
        .eq("workspace_id", workspaceId);

      if (error) throw error;
      setFeedback({ type: "success", text: "Perfil guardado correctamente." });
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "No se pudo guardar el perfil.",
      });
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none transition focus:border-violet-400/60 disabled:opacity-60";
  const labelClass = "block text-xs text-zinc-400";

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className={labelClass}>Nombre comercial
        <input required maxLength={120} disabled={!canEdit || busy} value={profile.business_name} onChange={e => update("business_name", e.target.value)} placeholder="Nombre de tu negocio" className={inputClass} />
      </label>

      <label className={labelClass}>Categoría
        <select disabled={!canEdit || busy} value={profile.category} onChange={e => update("category", e.target.value)} className={inputClass}>
          <option value="">Selecciona una categoría</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      </label>

      <label className={labelClass}>Descripción
        <textarea maxLength={2000} rows={4} disabled={!canEdit || busy} value={profile.description} onChange={e => update("description", e.target.value)} placeholder="Describe brevemente qué ofrece tu negocio..." className={inputClass + " resize-y"} />
      </label>

      <label className={labelClass}>Ubicación o zona de atención
        <input maxLength={240} disabled={!canEdit || busy} value={profile.location} onChange={e => update("location", e.target.value)} placeholder="Ej. Lima, Perú / Atención a nivel nacional" className={inputClass} />
      </label>

      <label className={labelClass}>Horario de atención
        <input maxLength={500} disabled={!canEdit || busy} value={profile.business_hours} onChange={e => update("business_hours", e.target.value)} placeholder="Ej. Lunes a sábado, 9:00 a 18:00" className={inputClass} />
      </label>

      <label className={labelClass}>Zona horaria
        <select disabled={!canEdit || busy} value={profile.timezone} onChange={e => update("timezone", e.target.value)} className={inputClass}>
          <option value="America/Lima">Lima (UTC−5)</option>
          <option value="America/Bogota">Bogotá (UTC−5)</option>
          <option value="America/Mexico_City">Ciudad de México</option>
          <option value="America/Santiago">Santiago</option>
          <option value="America/Argentina/Buenos_Aires">Buenos Aires</option>
          <option value="Europe/Madrid">Madrid</option>
        </select>
      </label>

      {!canEdit && <p className="text-xs text-amber-300">Tu rol permite consultar este perfil, pero solo propietarios y administradores pueden editarlo.</p>}
      {feedback && <p role="status" className={feedback.type === "success" ? "text-sm text-emerald-300" : "text-sm text-rose-300"}>{feedback.text}</p>}

      {canEdit && (
        <button type="submit" disabled={busy} className="w-full rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto">
          {busy ? "Guardando..." : "Guardar cambios"}
        </button>
      )}
    </form>
  );
}
