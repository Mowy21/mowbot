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

const timezones = [
  ["America/Lima", "Lima (UTC−5)"],
  ["America/Bogota", "Bogotá (UTC−5)"],
  ["America/Mexico_City", "Ciudad de México"],
  ["America/Santiago", "Santiago"],
  ["America/Argentina/Buenos_Aires", "Buenos Aires"],
  ["Europe/Madrid", "Madrid"],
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
  const [profile, setProfile] = useState(initialProfile);
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);

  function update<K extends keyof Profile>(key: K, value: Profile[K]) {
    setProfile(current => ({ ...current, [key]: value }));
    setFeedback(null);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!canEdit || busy) return;

    const businessName = profile.business_name.trim();
    if (!businessName) {
      setFeedback({ type: "error", text: "El nombre comercial es obligatorio." });
      return;
    }

    setBusy(true);
    setFeedback(null);

    try {
      const supabase = createClient();
      const { data, error } = await supabase
        .from("business_profiles")
        .update({
          business_name: businessName,
          category: profile.category,
          description: profile.description.trim(),
          location: profile.location.trim(),
          business_hours: profile.business_hours.trim(),
          timezone: profile.timezone,
        })
        .eq("workspace_id", workspaceId)
        .select("workspace_id")
        .maybeSingle();

      if (error) throw error;
      if (!data) throw new Error("No se guardaron cambios. Verifica que tengas permisos de administrador o propietario.");
      setProfile(current => ({ ...current, business_name: businessName }));
      setFeedback({ type: "success", text: "Cambios guardados correctamente." });
    } catch (error) {
      setFeedback({
        type: "error",
        text: error instanceof Error ? error.message : "No se pudo guardar el perfil.",
      });
    } finally {
      setBusy(false);
    }
  }

  const inputClass = "mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none transition focus:border-violet-400/60 disabled:cursor-not-allowed disabled:opacity-60";
  const labelClass = "block text-xs font-medium text-zinc-400";

  return (
    <form onSubmit={submit} className="space-y-5">
      <label className={labelClass}>Nombre comercial
        <input required maxLength={120} disabled={!canEdit || busy} value={profile.business_name} onChange={event => update("business_name", event.target.value)} placeholder="Nombre de tu negocio" className={inputClass} />
      </label>

      <label className={labelClass}>Categoría
        <select disabled={!canEdit || busy} value={profile.category} onChange={event => update("category", event.target.value)} className={inputClass}>
          <option value="">Selecciona una categoría</option>
          {categories.map(category => <option key={category} value={category}>{category}</option>)}
        </select>
      </label>

      <label className={labelClass}>Descripción
        <textarea maxLength={2000} rows={4} disabled={!canEdit || busy} value={profile.description} onChange={event => update("description", event.target.value)} placeholder="Describe brevemente qué ofrece tu negocio..." className={inputClass + " resize-y"} />
        <span className="mt-1 block text-right text-[10px] text-zinc-600">{profile.description.length}/2000</span>
      </label>

      <label className={labelClass}>Ubicación o zona de atención
        <input maxLength={240} disabled={!canEdit || busy} value={profile.location} onChange={event => update("location", event.target.value)} placeholder="Ej. Lima, Perú o atención a nivel nacional" className={inputClass} />
      </label>

      <label className={labelClass}>Horario de atención
        <input maxLength={500} disabled={!canEdit || busy} value={profile.business_hours} onChange={event => update("business_hours", event.target.value)} placeholder="Ej. Lunes a sábado, 9:00 a 18:00" className={inputClass} />
      </label>

      <label className={labelClass}>Zona horaria
        <select disabled={!canEdit || busy} value={profile.timezone} onChange={event => update("timezone", event.target.value)} className={inputClass}>
          {timezones.map(([value, label]) => <option key={value} value={value}>{label}</option>)}
        </select>
      </label>

      {!canEdit && <p className="rounded-lg border border-amber-400/20 bg-amber-400/[.06] p-3 text-xs leading-5 text-amber-200">Tu rol permite consultar el perfil, pero solo propietarios y administradores pueden modificarlo.</p>}
      {feedback && <p role="status" aria-live="polite" className={feedback.type === "success" ? "text-sm text-emerald-300" : "text-sm text-rose-300"}>{feedback.text}</p>}

      {canEdit && (
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <button type="submit" disabled={busy} className="rounded-lg bg-violet-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-400 disabled:cursor-not-allowed disabled:opacity-50">
            {busy ? "Guardando..." : "Guardar cambios"}
          </button>
          <span className="text-[11px] text-zinc-600">Los cambios se guardan en este espacio de trabajo.</span>
        </div>
      )}
    </form>
  );
}
