"use client";

import { useActionState } from "react";
import { createKnowledgeSource, type KnowledgeActionState } from "./actions";

const initialState: KnowledgeActionState = { status: "idle", message: "" };

export default function KnowledgeSourceForm() {
  const [state, formAction, pending] = useActionState(createKnowledgeSource, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <label className="block text-xs font-medium text-zinc-400">Título
        <input name="title" required minLength={2} maxLength={180} placeholder="Ej. Cambios y devoluciones" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60" />
      </label>
      <label className="block text-xs font-medium text-zinc-400">Categoría
        <select name="category" defaultValue="policies" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60">
          <option value="policies">Políticas y condiciones</option>
          <option value="products">Productos y servicios</option>
          <option value="shipping">Envíos y entregas</option>
          <option value="payments">Pagos y facturación</option>
          <option value="faq">Preguntas frecuentes</option>
          <option value="other">Otro</option>
        </select>
      </label>
      <label className="block text-xs font-medium text-zinc-400">Contenido
        <textarea name="content" required maxLength={20000} rows={6} placeholder="Escribe información clara y vigente que tu equipo pueda consultar..." className="mt-2 w-full resize-y rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm leading-6 text-zinc-100 outline-none focus:border-violet-400/60" />
        <span className="mt-1 block text-right text-[10px] text-zinc-600">Máximo 20 000 caracteres</span>
      </label>
      {state.message && <p role="status" aria-live="polite" className={state.status === "success" ? "text-xs text-emerald-300" : "text-xs text-rose-300"}>{state.message}</p>}
      <button type="submit" disabled={pending} className="rounded-lg bg-violet-500 px-4 py-3 text-xs font-semibold text-white transition hover:bg-violet-400 disabled:cursor-wait disabled:opacity-60">{pending ? "Guardando..." : "Guardar borrador"}</button>
    </form>
  );
}
