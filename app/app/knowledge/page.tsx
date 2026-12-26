import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import KnowledgeSourceForm from "./knowledge-source-form";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = {
  draft: "Borrador",
  active: "Activo",
  archived: "Archivado",
  failed: "Error",
};

export default async function KnowledgePage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);
  if (membershipError) {
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar la base de conocimiento</h1><p className="mt-2 text-sm text-zinc-400">Vuelve a intentarlo en unos momentos.</p></section>;
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: sources, error: sourcesError } = await supabase
    .from("knowledge_sources")
    .select("id, title, category, status, updated_at")
    .eq("workspace_id", membership.workspace_id)
    .order("updated_at", { ascending: false });

  if (sourcesError) {
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos consultar tus documentos</h1><p className="mt-2 text-sm text-zinc-400">Comprueba los permisos de la base de datos y vuelve a intentarlo.</p></section>;
  }

  const canManage = membership.role === "owner" || membership.role === "admin";
  const items = sources ?? [];

  return (
    <main className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-xs font-semibold tracking-[.18em] text-violet-300">INFORMACIÓN DEL NEGOCIO</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Base de conocimiento</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Organiza políticas, productos, entregas y respuestas frecuentes en un espacio centralizado.</p></div><span className="rounded-full border border-white/10 px-3 py-1.5 text-xs text-zinc-400">{items.length} {items.length === 1 ? "documento" : "documentos"}</span></div>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">Contenido guardado</h2><p className="mt-1 text-xs text-zinc-500">Información registrada para este espacio de trabajo.</p></div><span className="text-[10px] text-zinc-600">Más recientes primero</span></div>
          {items.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-white/10 px-5 py-10 text-center"><span className="text-2xl text-zinc-600">▤</span><h3 className="mt-3 text-sm font-medium text-zinc-300">Aún no hay documentos</h3><p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-zinc-500">Añade información real de tu negocio para mantenerla organizada y preparar futuras funciones de asistencia.</p></div>
          ) : (
            <ul className="mt-5 divide-y divide-white/[.06]">{items.map(item => <li key={item.id} className="flex flex-wrap items-center justify-between gap-3 py-4 first:pt-0"><div className="min-w-0"><h3 className="truncate text-sm font-medium text-zinc-200">{item.title}</h3><p className="mt-1 text-[11px] text-zinc-500">{item.category} · Actualizado {new Date(item.updated_at).toLocaleDateString("es-PE")}</p></div><span className={`rounded-full border px-2.5 py-1 text-[10px] ${item.status === "active" ? "border-emerald-400/20 text-emerald-300" : "border-white/10 text-zinc-400"}`}>{statusLabels[item.status] ?? item.status}</span></li>)}</ul>
          )}
        </section>

        <aside className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
          <h2 className="text-sm font-semibold">Añadir información</h2>
          <p className="mt-1 text-xs leading-5 text-zinc-500">Guarda un documento como borrador. Solo propietarios y administradores pueden añadir contenido.</p>
          {canManage ? <div className="mt-5"><KnowledgeSourceForm /></div> : <p className="mt-5 rounded-lg border border-amber-300/15 bg-amber-300/[.05] p-3 text-xs leading-5 text-amber-100">Tu rol permite consultar la información, pero no modificarla.</p>}
        </aside>
      </div>
      <div className="mt-7 rounded-xl border border-violet-400/10 bg-violet-400/[.035] p-4"><p className="text-xs leading-5 text-zinc-400">Los documentos se guardan en Supabase y respetan los permisos del espacio. Por ahora se almacenan como borradores: todavía no se indexan ni se utilizan para responder automáticamente a clientes.</p></div>
      <Link href="/app" className="mt-6 inline-flex text-xs text-violet-300 hover:text-violet-200">← Volver al resumen</Link>
    </main>
  );
}
