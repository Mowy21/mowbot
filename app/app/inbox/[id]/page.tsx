import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { assignConversationToMe, updateConversationStatus } from "../actions";

export const dynamic = "force-dynamic";

const labels: Record<string, string> = { open: "Abierta", pending: "Pendiente", closed: "Cerrada" };

export default async function ConversationDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();

  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase.from("workspace_members")
    .select("workspace_id, role").eq("user_id", userId).limit(1);
  if (membershipError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar la conversación</h1></section>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: conversation, error } = await supabase.from("conversations")
    .select("id, contact_id, status, assigned_user_id, assigned_to_human, last_message_at, created_at")
    .eq("id", id).eq("workspace_id", membership.workspace_id).maybeSingle();
  if (error) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos consultar la conversación</h1><p className="mt-2 text-sm text-zinc-400">Vuelve a intentarlo en unos momentos.</p></section>;
  if (!conversation) notFound();

  const [{ data: contact }, { data: messages }] = await Promise.all([
    supabase.from("contacts").select("display_name, channel, external_contact_id").eq("id", conversation.contact_id).eq("workspace_id", membership.workspace_id).maybeSingle(),
    supabase.from("messages").select("id, direction, sender_type, message_type, content, delivery_status, created_at").eq("conversation_id", conversation.id).eq("workspace_id", membership.workspace_id).order("created_at", { ascending: true }).limit(200),
  ]);

  const canManage = ["owner", "admin", "agent"].includes(membership.role);
  const name = contact?.display_name || contact?.external_contact_id || "Contacto";
  const statusTone = conversation.status === "open" ? "text-emerald-300 border-emerald-400/20" : conversation.status === "pending" ? "text-amber-200 border-amber-300/20" : "text-zinc-500 border-zinc-500/20";

  return (
    <main className="mx-auto max-w-5xl">
      <Link href="/app/inbox" className="text-xs text-violet-300 transition hover:text-violet-200">← Volver a conversaciones</Link>
      <header className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-400/[.09] text-lg font-semibold text-violet-200">{name.slice(0, 1).toLocaleUpperCase("es")}</span><div><p className="text-[10px] font-semibold tracking-[.2em] text-violet-300">CONVERSACIÓN</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">{name}</h1><p className="mt-1 text-xs text-zinc-500">{contact?.channel ?? "Canal"} · {contact?.external_contact_id ?? "Identificador no disponible"}</p></div></div>
        <span className={`rounded-full border px-3 py-1.5 text-[10px] ${statusTone}`}>{labels[conversation.status] ?? conversation.status}</span>
      </header>

      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_250px]">
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
          <div className="flex items-center justify-between border-b border-white/[.06] pb-4"><div><h2 className="text-sm font-semibold">Historial de mensajes</h2><p className="mt-1 text-[10px] text-zinc-500">Hasta 200 mensajes · solo lectura</p></div><span className="text-[10px] text-zinc-600">{messages?.length ?? 0} mensajes</span></div>
          {!messages?.length ? <div className="py-14 text-center"><p className="text-sm text-zinc-300">Todavía no hay mensajes registrados</p><p className="mt-2 text-xs text-zinc-500">Los mensajes aparecerán aquí cuando el proveedor los registre en MowBot.</p></div> : <ol className="space-y-4 py-5">{messages.map(message => {
            const outbound = message.direction === "outbound";
            return <li key={message.id} className={`flex ${outbound ? "justify-end" : "justify-start"}`}><article className={`max-w-[88%] rounded-2xl border px-4 py-3 ${outbound ? "border-violet-300/15 bg-violet-400/[.07]" : "border-white/[.07] bg-white/[.025]"}`}><div className="flex flex-wrap items-center gap-2 text-[9px] uppercase tracking-wide text-zinc-500"><span>{message.sender_type === "customer" ? "Cliente" : message.sender_type === "assistant" ? "Asistente" : message.sender_type === "human" ? "Equipo" : "Sistema"}</span><span>·</span><span>{new Date(message.created_at).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" })}</span>{outbound && <><span>·</span><span>{message.delivery_status}</span></>}</div><p className="mt-2 whitespace-pre-wrap break-words text-xs leading-6 text-zinc-200">{message.content || (message.message_type === "text" ? "Mensaje sin contenido de texto." : `Contenido de tipo: ${message.message_type}`)}</p></article></li>;
          })}</ol>}
          <div className="border-t border-white/[.06] pt-4"><p className="text-[10px] leading-5 text-zinc-600">El envío de respuestas todavía no está habilitado. No se enviará ningún mensaje desde esta vista hasta integrar y validar el proveedor.</p></div>
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
            <p className="text-[10px] font-semibold tracking-[.16em] text-zinc-500">GESTIÓN</p>
            <p className="mt-4 text-xs text-zinc-400">Responsable</p><p className="mt-1 text-sm text-zinc-200">{conversation.assigned_user_id === userId ? "Asignada a ti" : conversation.assigned_user_id ? "Asignada a otro miembro" : "Sin asignar"}</p>
            {canManage && conversation.assigned_user_id !== userId && <form action={assignConversationToMe} className="mt-3"><input type="hidden" name="conversationId" value={conversation.id}/><button className="w-full rounded-lg border border-violet-300/20 px-3 py-2.5 text-[11px] font-medium text-violet-200 hover:bg-violet-300/[.08]">Asignarme conversación</button></form>}
            <div className="my-4 border-t border-white/[.06]"/>
            <p className="text-xs text-zinc-400">Cambiar estado</p>
            {canManage && <div className="mt-3 flex flex-col gap-2">{(["open", "pending", "closed"] as const).filter(value => value !== conversation.status).map(value => <form key={value} action={updateConversationStatus}><input type="hidden" name="conversationId" value={conversation.id}/><input type="hidden" name="status" value={value}/><button className="w-full rounded-lg border border-white/10 px-3 py-2.5 text-left text-[11px] text-zinc-300 transition hover:bg-white/[.04]">{value === "open" ? "Marcar como abierta" : value === "pending" ? "Marcar como pendiente" : "Cerrar conversación"}</button></form>)}</div>}
          </section>
          <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5"><p className="text-[10px] font-semibold tracking-[.16em] text-zinc-500">DETALLES</p><dl className="mt-4 space-y-3"><div><dt className="text-[10px] text-zinc-600">Canal</dt><dd className="mt-1 text-xs capitalize text-zinc-300">{contact?.channel ?? "No disponible"}</dd></div><div><dt className="text-[10px] text-zinc-600">Creada</dt><dd className="mt-1 text-xs text-zinc-300">{new Date(conversation.created_at).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" })}</dd></div><div><dt className="text-[10px] text-zinc-600">Derivación humana</dt><dd className="mt-1 text-xs text-zinc-300">{conversation.assigned_to_human ? "Marcada para atención humana" : "No marcada"}</dd></div></dl></section>
        </aside>
      </div>
    </main>
  );
}
