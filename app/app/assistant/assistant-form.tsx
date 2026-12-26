"use client";

import { useActionState } from "react";
import { saveAssistantConfiguration, type AssistantActionState } from "./actions";

const initialState: AssistantActionState = { status: "idle", message: "" };

export default function AssistantForm({
  initialValues,
  canEdit,
}: {
  initialValues: {
    name: string;
    tone: string;
    instructions: string;
    human_handoff_enabled: boolean;
  };
  canEdit: boolean;
}) {
  const [state, formAction, pending] = useActionState(saveAssistantConfiguration, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <fieldset disabled={!canEdit || pending} className="space-y-5 disabled:opacity-70">
        <label className="block text-xs font-medium text-zinc-400">
          Nombre del asistente
          <input name="name" required minLength={2} maxLength={80} defaultValue={initialValues.name} placeholder="Ej. Asistente de ventas" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm text-zinc-100 outline-none transition focus:border-violet-400/60" />
        </label>

        <label className="block text-xs font-medium text-zinc-400">
          Tono de comunicación
          <select name="tone" defaultValue={initialValues.tone} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm text-zinc-100 outline-none transition focus:border-violet-400/60">
            <option value="friendly_professional">Amable y profesional</option>
            <option value="professional">Profesional</option>
            <option value="warm">Cercano y cálido</option>
            <option value="concise">Directo y conciso</option>
          </select>
        </label>

        <label className="block text-xs font-medium text-zinc-400">
          Instrucciones principales
          <textarea name="instructions" maxLength={6000} rows={9} defaultValue={initialValues.instructions} placeholder="Describe qué hace tu negocio, cómo debe atender el asistente, qué debe evitar y cuándo debe derivar la conversación a una persona..." className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm leading-6 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60" />
          <span className="mt-1 block text-right text-[10px] text-zinc-600">Máximo 6 000 caracteres</span>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-white/[.08] bg-white/[.025] p-4">
          <input type="checkbox" name="human_handoff_enabled" defaultChecked={initialValues.human_handoff_enabled} className="mt-0.5 h-4 w-4 accent-violet-500" />
          <span><span className="block text-xs font-medium text-zinc-200">Permitir atención humana</span><span className="mt-1 block text-[11px] leading-5 text-zinc-500">Prepara la derivación a una persona cuando el asistente no deba continuar. La transferencia real se habilitará con el módulo de conversaciones.</span></span>
        </label>
      </fieldset>

      {!canEdit && <p className="rounded-xl border border-amber-300/15 bg-amber-300/[.05] p-3 text-xs leading-5 text-amber-100">Tu rol permite consultar esta configuración, pero solo propietarios y administradores pueden modificarla.</p>}
      {state.message && <p role="status" aria-live="polite" className={state.status === "success" ? "text-xs text-emerald-300" : "text-xs text-rose-300"}>{state.message}</p>}

      {canEdit && <div className="flex flex-wrap items-center gap-3"><button type="submit" disabled={pending} className="rounded-xl bg-violet-500 px-5 py-3 text-xs font-semibold text-white transition hover:bg-violet-400 disabled:cursor-wait disabled:opacity-60">{pending ? "Guardando..." : "Guardar configuración"}</button><span className="text-[10px] text-zinc-600">Se guarda como borrador; no activa respuestas automáticas.</span></div>}
    </form>
  );
}
