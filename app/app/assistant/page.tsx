import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import AssistantForm from "./assistant-form";

export const dynamic = "force-dynamic";

export default async function AssistantPage() {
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
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar el asistente</h1><p className="mt-2 text-sm text-zinc-400">Vuelve a intentarlo en unos momentos.</p></section>;
  }
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const [{ data: assistant, error: assistantError }, { count: activeKnowledgeCount }] = await Promise.all([
    supabase.from("assistants").select("name, tone, instructions, human_handoff_enabled, is_enabled").eq("workspace_id", membership.workspace_id).maybeSingle(),
    supabase.from("knowledge_sources").select("id", { count: "exact", head: true }).eq("workspace_id", membership.workspace_id).eq("status", "active"),
  ]);

  if (assistantError) {
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos consultar la configuración</h1><p className="mt-2 text-sm text-zinc-400">Comprueba los permisos de la tabla de asistentes y vuelve a intentarlo.</p></section>;
  }

  const canEdit = membership.role === "owner" || membership.role === "admin";

  return (
    <main className="mx-auto max-w-5xl">
      <Link href="/app" className="text-xs text-violet-300 transition hover:text-violet-200">← Volver al resumen</Link>
      <header className="mt-6 flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">AUTOMATIZACIÓN</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">Asistente del negocio</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Define la identidad, el tono y las reglas de atención que usaremos para preparar tu asistente.</p></div>
        <span className="rounded-full border border-amber-300/15 bg-amber-300/[.05] px-3 py-1.5 text-[10px] text-amber-200">Configuración · Borrador</span>
      </header>

      <div className="mt-7 grid gap-5 lg:grid-cols-[minmax(0,1fr)_270px]">
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-7">
          <div className="mb-6 border-b border-white/[.06] pb-5"><h2 className="text-sm font-semibold">Identidad y comportamiento</h2><p className="mt-1 text-xs leading-5 text-zinc-500">Esta configuración pertenece únicamente a tu espacio de trabajo.</p></div>
          <AssistantForm initialValues={{ name: assistant?.name ?? "Asistente", tone: assistant?.tone ?? "friendly_professional", instructions: assistant?.instructions ?? "", human_handoff_enabled: assistant?.human_handoff_enabled ?? true }} canEdit={canEdit} />
        </section>

        <aside className="space-y-4">
          <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
            <p className="text-[10px] font-semibold tracking-[.16em] text-zinc-500">ESTADO DEL ASISTENTE</p>
            <div className="mt-4 flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-amber-300" /><span className="text-sm font-medium text-zinc-200">Desactivado</span></div>
            <p className="mt-2 text-xs leading-5 text-zinc-500">Guardar instrucciones no activa el envío de mensajes. La activación estará disponible cuando exista un canal conectado y el flujo haya sido probado.</p>
          </section>
          <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
            <p className="text-[10px] font-semibold tracking-[.16em] text-zinc-500">FUENTES ACTIVAS</p>
            <p className="mt-2 text-3xl font-semibold tabular-nums">{activeKnowledgeCount ?? 0}</p>
            <p className="mt-1 text-xs leading-5 text-zinc-500">Documentos activos disponibles para una futura conexión con el asistente.</p>
            <Link href="/app/knowledge" className="mt-4 inline-flex text-xs font-medium text-violet-300 hover:text-violet-200">Gestionar conocimiento →</Link>
          </section>
          <section className="rounded-2xl border border-violet-300/10 bg-violet-300/[.035] p-5">
            <p className="text-xs font-semibold text-violet-100">Siguiente etapa</p>
            <p className="mt-2 text-xs leading-5 text-zinc-400">Conectar recuperación de conocimiento, reglas de negocio, pruebas controladas y derivación a atención humana.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}
