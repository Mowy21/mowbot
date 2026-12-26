import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import KnowledgeSourceForm from "./knowledge-source-form";
import { updateKnowledgeStatus } from "./actions";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = { draft: "Borrador", active: "Activo", archived: "Archivado", failed: "Error" };
const categoryLabels: Record<string, string> = { policies: "Políticas", products: "Productos", shipping: "Envíos", payments: "Pagos", faq: "Preguntas frecuentes", other: "Otro", information: "Información" };

export default async function KnowledgePage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLocaleLowerCase("es");
  const statusFilter = ["all", "draft", "active", "archived", "failed"].includes(params.status ?? "") ? (params.status ?? "all") : "all";

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase.from("workspace_members")
    .select("workspace_id, role").eq("user_id", userId).limit(1);
  if (membershipError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar la base de conocimiento</h1><p className="mt-2 text-sm text-zinc-400">Vuelve a intentarlo en unos momentos.</p></section>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: sources, error: sourcesError } = await supabase.from("knowledge_sources")
    .select("id, title, category, content, status, updated_at")
    .eq("workspace_id", membership.workspace_id).order("updated_at", { ascending: false });
  if (sourcesError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos consultar tus documentos</h1><p className="mt-2 text-sm text-zinc-400">Comprueba los permisos de la base de datos y vuelve a intentarlo.</p></section>;

  const canManage = membership.role === "owner" || membership.role === "admin";
  const allItems = sources ?? [];
  const items = allItems.filter(item => (statusFilter === "all" || item.status === statusFilter) && (!query || item.title.toLocaleLowerCase("es").includes(query) || item.content.toLocaleLowerCase("es").includes(query)));
  const counts = { all: allItems.length, draft: allItems.filter(x => x.status === "draft").length, archived: allItems.filter(x => x.status === "archived").length };

  return (
    <main className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">INFORMACIÓN DEL NEGOCIO</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">Base de conocimiento</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Organiza productos, políticas, entregas y respuestas frecuentes en un espacio centralizado.</p></div><span className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[11px] text-zinc-400">{allItems.length} {allItems.length === 1 ? "documento" : "documentos"}</span></div>

      <div className="mt-7 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Total</p><p className="mt-2 text-2xl font-semibold tabular-nums">{counts.all}</p></div>
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Borradores</p><p className="mt-2 text-2xl font-semibold tabular-nums">{counts.draft}</p></div>
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Archivados</p><p className="mt-2 text-2xl font-semibold tabular-nums">{counts.archived}</p></div>
      </div>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_350px]">
        <section className="min-w-0 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">Contenido guardado</h2><p className="mt-1 text-xs text-zinc-500">Busca y administra la información de este espacio.</p></div><span className="text-[10px] text-zinc-600">{items.length} resultados</span></div>
          <form method="GET" className="mt-5 flex flex-col gap-2 sm:flex-row">
            <input name="q" defaultValue={params.q ?? ""} placeholder="Buscar por título o contenido..." aria-label="Buscar documentos" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-xs text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-400/50" />
            <select name="status" defaultValue={statusFilter} aria-label="Filtrar por estado" className="rounded-lg border border-white/10 bg-[#171722] px-3 py-2.5 text-xs text-zinc-300 outline-none focus:border-violet-400/50"><option value="all">Todos los estados</option><option value="draft">Borradores</option><option value="active">Activos</option><option value="archived">Archivados</option><option value="failed">Con error</option></select>
            <button className="rounded-lg border border-violet-300/20 bg-violet-300/[.08] px-4 py-2.5 text-xs font-medium text-violet-200 transition hover:bg-violet-300/[.13]">Buscar</button>
          </form>

          {items.length === 0 ? (
            <div className="mt-6 rounded-xl border border-dashed border-white/10 px-5 py-12 text-center"><span className="text-2xl text-zinc-600">▤</span><h3 className="mt-3 text-sm font-medium text-zinc-300">{allItems.length === 0 ? "Aún no hay documentos" : "No encontramos resultados"}</h3><p className="mx-auto mt-2 max-w-sm text-xs leading-5 text-zinc-500">{allItems.length === 0 ? "Añade información real de tu negocio para mantenerla organizada y preparar futuras funciones de asistencia." : "Prueba con otro término o cambia el filtro de estado."}</p></div>
          ) : (
            <ul className="mt-5 divide-y divide-white/[.06]">{items.map(item => <li key={item.id} className="py-4 first:pt-0"><div className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0 flex-1"><h3 className="break-words text-sm font-medium text-zinc-200">{item.title}</h3><p className="mt-1 text-[10px] text-zinc-500">{categoryLabels[item.category] ?? item.category} · Actualizado {new Date(item.updated_at).toLocaleDateString("es-PE")}</p><p className="mt-2 line-clamp-2 whitespace-pre-wrap text-xs leading-5 text-zinc-500">{item.content}</p></div><span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] ${item.status === "active" ? "border-emerald-400/20 bg-emerald-400/[.05] text-emerald-300" : item.status === "archived" ? "border-zinc-500/20 text-zinc-500" : "border-white/10 text-zinc-400"}`}>{statusLabels[item.status] ?? item.status}</span></div>
              {canManage && <div className="mt-3 flex flex-wrap items-center gap-4">
                <Link href={`/app/knowledge/${item.id}`} className="text-[11px] font-medium text-violet-300 transition hover:text-violet-200">Editar documento</Link>
                {item.status === "draft" && <form action={updateKnowledgeStatus}><input type="hidden" name="sourceId" value={item.id} /><input type="hidden" name="nextStatus" value="active" /><button className="text-[11px] font-semibold text-emerald-300 transition hover:text-emerald-200">Activar documento</button></form>}
                {(item.status === "draft" || item.status === "active") && <form action={updateKnowledgeStatus}><input type="hidden" name="sourceId" value={item.id} /><input type="hidden" name="nextStatus" value="archived" /><button className="text-[11px] font-medium text-zinc-400 transition hover:text-zinc-200">Archivar</button></form>}
                {item.status === "archived" && <form action={updateKnowledgeStatus}><input type="hidden" name="sourceId" value={item.id} /><input type="hidden" name="nextStatus" value="draft" /><button className="text-[11px] font-medium text-violet-300 transition hover:text-violet-200">Restaurar como borrador</button></form>}
              </div>}
            </li>)}</ul>
          )}
        </section>

        <aside className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
          <div className="flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-400/[.1] text-violet-200">＋</span><div><h2 className="text-sm font-semibold">Añadir información</h2><p className="mt-0.5 text-[10px] text-zinc-500">Nuevo documento</p></div></div>
          <p className="mt-4 text-xs leading-5 text-zinc-500">Guarda un documento como borrador. Solo propietarios y administradores pueden añadir contenido.</p>
          {canManage ? <div className="mt-5"><KnowledgeSourceForm /></div> : <p className="mt-5 rounded-lg border border-amber-300/15 bg-amber-300/[.05] p-3 text-xs leading-5 text-amber-100">Tu rol permite consultar la información, pero no modificarla.</p>}
        </aside>
      </div>
      <div className="mt-7 rounded-xl border border-violet-400/10 bg-violet-400/[.035] p-4"><p className="text-xs leading-5 text-zinc-400">Los documentos se guardan en Supabase y respetan los permisos del espacio. Por ahora se almacenan como borradores: todavía no se indexan ni se utilizan para responder automáticamente a clientes. Archivar no elimina el contenido.</p></div>
      <Link href="/app" className="mt-6 inline-flex text-xs text-violet-300 hover:text-violet-200">← Volver al resumen</Link>
    </main>
  );
}
