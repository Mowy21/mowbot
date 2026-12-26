"use client";

import Link from "next/link";
import { useActionState } from "react";
import { updateKnowledgeSource, type KnowledgeActionState } from "./actions";

const initialState: KnowledgeActionState = { status: "idle", message: "" };

export default function KnowledgeEditor({ source }: { source: { id: string; title: string; category: string; content: string; status: string; version: number } }) {
  const [state, formAction, pending] = useActionState(updateKnowledgeSource, initialState);
  return <form action={formAction} className="space-y-5">
    <input type="hidden" name="sourceId" value={source.id}/>
    <div className="flex flex-wrap items-center justify-between gap-2"><span className="rounded-full border border-white/10 px-3 py-1 text-[10px] text-zinc-400">Versión {source.version}</span><span className="text-[10px] text-zinc-500">Estado: {source.status === "active" ? "Activo" : source.status === "archived" ? "Archivado" : "Borrador"}</span></div>
    <label className="block text-xs font-medium text-zinc-400">Título<input name="title" required minLength={2} maxLength={180} defaultValue={source.title} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60"/></label>
    <label className="block text-xs font-medium text-zinc-400">Categoría<select name="category" defaultValue={source.category} className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60"><option value="policies">Políticas y condiciones</option><option value="products">Productos y servicios</option><option value="shipping">Envíos y entregas</option><option value="payments">Pagos y facturación</option><option value="faq">Preguntas frecuentes</option><option value="other">Otro</option><option value="information">Información</option></select></label>
    <label className="block text-xs font-medium text-zinc-400">Contenido<textarea name="content" required maxLength={20000} rows={15} defaultValue={source.content} className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-black/20 px-3.5 py-3 text-sm leading-6 text-zinc-100 outline-none focus:border-violet-400/60"/><span className="mt-1 block text-right text-[10px] text-zinc-600">Máximo 20 000 caracteres</span></label>
    {state.message && <p role="status" aria-live="polite" className={state.status === "success" ? "text-xs text-emerald-300" : "text-xs text-rose-300"}>{state.message}</p>}
    <div className="flex flex-wrap items-center gap-3"><button type="submit" disabled={pending} className="rounded-xl bg-violet-500 px-5 py-3 text-xs font-semibold text-white transition hover:bg-violet-400 disabled:opacity-60">{pending ? "Guardando..." : "Guardar cambios"}</button><Link href="/app/knowledge" className="rounded-xl border border-white/10 px-5 py-3 text-xs text-zinc-300 hover:bg-white/[.04]">Volver</Link></div>
    <p className="text-[10px] leading-5 text-zinc-600">Cada modificación incrementa la versión del documento. Su estado de publicación se conserva.</p>
  </form>;
}
