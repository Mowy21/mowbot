import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { assignConversationToMe, updateConversationStatus } from "./actions";

export const dynamic = "force-dynamic";

const statusLabels: Record<string, string> = { open: "Abierta", pending: "Pendiente", closed: "Cerrada" };

export default async function InboxPage({ searchParams }: { searchParams: Promise<{ q?: string; status?: string }> }) {
  const params = await searchParams;
  const query = (params.q ?? "").trim().toLocaleLowerCase("es");
  const status = ["all", "open", "pending", "closed"].includes(params.status ?? "") ? params.status ?? "all" : "all";

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);
  if (membershipError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar la bandeja</h1><p className="mt-2 text-sm text-zinc-400">Vuelve a intentarlo en unos momentos.</p></section>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const canManage = ["owner", "admin", "agent"].includes(membership.role);
  let conversationQuery = supabase.from("conversations")
    .select("id, contact_id, status, assigned_user_id, assigned_to_human, last_message_at, created_at")
    .eq("workspace_id", membership.workspace_id)
    .order("last_message_at", { ascending: false, nullsFirst: false })
    .limit(100);
  if (status !== "all") conversationQuery = conversationQuery.eq("status", status);

  const { data: conversations, error: conversationsError } = await conversationQuery;
  if (conversationsError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos consultar las conversaciones</h1><p className="mt-2 text-sm text-zinc-400">Comprueba los permisos de Supabase y vuelve a intentarlo.</p></section>;

  const rows = conversations ?? [];
  const contactIds = [...new Set(rows.map(row => row.contact_id))];
  const conversationIds = rows.map(row => row.id);
  const [{ data: contacts }, { data: messages }, { count: openCount }, { count: pendingCount }, { count: closedCount }] = await Promise.all([
    contactIds.length ? supabase.from("contacts").select("id, display_name, channel, external_contact_id").eq("workspace_id", membership.workspace_id).in("id", contactIds) : Promise.resolve({ data: [] }),
    conversationIds.length ? supabase.from("messages").select("id, conversation_id, content, direction, sender_type, created_at").eq("workspace_id", membership.workspace_id).in("conversation_id", conversationIds).order("created_at", { ascending: false }) : Promise.resolve({ data: [] }),
    supabase.from("conversations").select("id", { count: "exact", head: true }).eq("workspace_id", membership.workspace_id).eq("status", "open"),
    supabase.from("conversations").select("id", { count: "exact", head: true }).eq("workspace_id", membership.workspace_id).eq("status", "pending"),
    supabase.from("conversations").select("id", { count: "exact", head: true }).eq("workspace_id", membership.workspace_id).eq("status", "closed"),
  ]);

  const contactMap = new Map((contacts ?? []).map(contact => [contact.id, contact]));
  const latestMessageMap = new Map<string, { content: string | null; direction: string; created_at: string }>();
  for (const message of messages ?? []) if (!latestMessageMap.has(message.conversation_id)) latestMessageMap.set(message.conversation_id, message);

  const filtered = rows.filter(row => {
    if (!query) return true;
    const contact = contactMap.get(row.contact_id);
    const message = latestMessageMap.get(row.id);
    const haystack = [contact?.display_name, contact?.external_contact_id, message?.content].filter(Boolean).join(" ").toLocaleLowerCase("es");
    return haystack.includes(query);
  });

  return (
    <main className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">ATENCIÓN AL CLIENTE</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">Bandeja de conversaciones</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Consulta y organiza las conversaciones que lleguen a los canales conectados de tu negocio.</p></div>
        <span className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[10px] text-zinc-400">Datos en tiempo real · Supabase</span>
      </div>

      <div className="mt-7 grid grid-cols-3 gap-3">
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Abiertas</p><p className="mt-2 text-2xl font-semibold tabular-nums">{openCount ?? 0}</p></div>
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Pendientes</p><p className="mt-2 text-2xl font-semibold tabular-nums">{pendingCount ?? 0}</p></div>
        <div className="rounded-xl border border-white/[.08] bg-[#11111b] p-4"><p className="text-[10px] uppercase tracking-wide text-zinc-500">Cerradas</p><p className="mt-2 text-2xl font-semibold tabular-nums">{closedCount ?? 0}</p></div>
      </div>

      <section className="mt-6 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">Actividad de clientes</h2><p className="mt-1 text-xs text-zinc-500">Mostramos únicamente conversaciones guardadas para este espacio.</p></div><span className="text-[10px] text-zinc-600">{filtered.length} resultados · máximo 100 cargados</span></div>
        <form method="GET" className="mt-5 flex flex-col gap-2 sm:flex-row">
          <input name="q" defaultValue={params.q ?? ""} placeholder="Buscar contacto o mensaje..." aria-label="Buscar conversaciones" className="min-w-0 flex-1 rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-xs text-zinc-100 outline-none placeholder:text-zinc-600 focus:border-violet-400/50" />
          <select name="status" defaultValue={status} aria-label="Filtrar conversaciones" className="rounded-lg border border-white/10 bg-[#171722] px-3 py-2.5 text-xs text-zinc-300 outline-none focus:border-violet-400/50"><option value="all">Todos los estados</option><option value="open">Abiertas</option><option value="pending">Pendientes</option><option value="closed">Cerradas</option></select>
          <button className="rounded-lg border border-violet-300/20 bg-violet-300/[.08] px-4 py-2.5 text-xs font-medium text-violet-200 transition hover:bg-violet-300/[.13]">Buscar</button>
        </form>

        {filtered.length === 0 ? (
          <div className="mt-6 rounded-xl border border-dashed border-white/10 px-5 py-14 text-center">
            <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/[.03] text-xl text-zinc-500">◌</span>
            <h3 className="mt-4 text-sm font-medium text-zinc-200">{rows.length === 0 ? "Tu bandeja está lista" : "No encontramos conversaciones"}</h3>
            <p className="mx-auto mt-2 max-w-md text-xs leading-6 text-zinc-500">{rows.length === 0 ? "Cuando un canal conectado reciba mensajes y estos se registren en MowBot, aparecerán aquí. Todavía no hay conversaciones reales para mostrar." : "Prueba con otro término o cambia el filtro de estado."}</p>
            <Link href="/app/channels" className="mt-5 inline-flex rounded-xl border border-white/10 px-4 py-2.5 text-xs text-zinc-300 transition hover:bg-white/[.04]">Revisar canales conectados</Link>
          </div>
        ) : (
          <ul className="mt-5 divide-y divide-white/[.06]">
            {filtered.map(row => {
              const contact = contactMap.get(row.contact_id);
              const message = latestMessageMap.get(row.id);
              const contactName = contact?.display_name || contact?.external_contact_id || "Contacto";
              return <li key={row.id} className="py-4 first:pt-0">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex min-w-0 flex-1 items-start gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-violet-400/[.09] text-sm font-semibold text-violet-200">{contactName.slice(0, 1).toLocaleUpperCase("es")}</span>
                    <div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><Link href={`/app/inbox/${row.id}`} className="text-sm font-medium text-zinc-200 transition hover:text-violet-200">{contactName}</Link><span className="rounded-full border border-white/10 px-2 py-0.5 text-[9px] uppercase tracking-wide text-zinc-500">{contact?.channel ?? "Canal"}</span><span className={`rounded-full border px-2 py-0.5 text-[9px] ${row.status === "open" ? "border-emerald-400/20 text-emerald-300" : row.status === "pending" ? "border-amber-300/20 text-amber-200" : "border-zinc-500/20 text-zinc-500"}`}>{statusLabels[row.status] ?? row.status}</span></div><p className="mt-1 break-all text-[10px] text-zinc-600">{contact?.external_contact_id ?? "Identificador no disponible"}</p><p className="mt-2 line-clamp-2 text-xs leading-5 text-zinc-400">{message?.content || "Todavía no hay mensajes de texto en esta conversación."}</p><p className="mt-2 text-[10px] text-zinc-600">{message ? new Date(message.created_at).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" }) : "Sin mensajes"} · {row.assigned_user_id === userId ? "Asignada a ti" : row.assigned_user_id ? "Asignada a otro miembro" : "Sin asignar"}</p></div>
                  </div>
                  {canManage && <div className="flex shrink-0 flex-wrap gap-2">
                    {!row.assigned_user_id && <form action={assignConversationToMe}><input type="hidden" name="conversationId" value={row.id} /><button className="rounded-lg border border-violet-300/20 px-3 py-2 text-[10px] font-medium text-violet-200 transition hover:bg-violet-300/[.08]">Asignarme</button></form>}
                    {row.status !== "closed" && <form action={updateConversationStatus}><input type="hidden" name="conversationId" value={row.id} /><input type="hidden" name="status" value="closed" /><button className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-400 transition hover:bg-white/[.04]">Cerrar</button></form>}
                    {row.status === "closed" && <form action={updateConversationStatus}><input type="hidden" name="conversationId" value={row.id} /><input type="hidden" name="status" value="open" /><button className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-300 transition hover:bg-white/[.04]">Reabrir</button></form>}
                    {row.status === "open" && <form action={updateConversationStatus}><input type="hidden" name="conversationId" value={row.id} /><input type="hidden" name="status" value="pending" /><button className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-400 transition hover:bg-white/[.04]">Posponer</button></form>}
                    {row.status === "pending" && <form action={updateConversationStatus}><input type="hidden" name="conversationId" value={row.id} /><input type="hidden" name="status" value="open" /><button className="rounded-lg border border-white/10 px-3 py-2 text-[10px] text-zinc-300 transition hover:bg-white/[.04]">Reabrir</button></form>}
                  </div>}
                </div>
              </li>;
            })}
          </ul>
        )}
      </section>
      <p className="mt-5 text-[10px] leading-5 text-zinc-600">La bandeja permite organizar registros existentes. El envío y recepción de mensajes, la actualización automática y la transferencia humana se habilitarán al conectar un proveedor de WhatsApp.</p>
    </main>
  );
}
