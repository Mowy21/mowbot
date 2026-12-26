import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function WorkspacePage() {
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
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos cargar tu espacio</h1><p className="mt-2 text-sm text-zinc-400">Actualiza la página. Si el problema continúa, revisa la conexión con Supabase.</p></section>;
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .eq("id", membership.workspace_id)
    .single();

  if (workspaceError || !workspace) {
    return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos cargar tu negocio</h1><p className="mt-2 text-sm text-zinc-400">Comprueba la configuración de la base de datos antes de continuar.</p></section>;
  }

  const { data: profile } = await supabase
    .from("business_profiles")
    .select("business_name, category, description, location, business_hours, timezone")
    .eq("workspace_id", workspace.id)
    .maybeSingle();

  const { count: knowledgeCount } = await supabase
    .from("knowledge_sources")
    .select("id", { count: "exact", head: true })
    .eq("workspace_id", workspace.id);

  const profileFields = [profile?.business_name, profile?.category, profile?.description, profile?.location, profile?.business_hours];
  const completedFields = profileFields.filter(value => Boolean(value?.trim())).length;
  const completion = Math.round((completedFields / profileFields.length) * 100);
  const businessName = profile?.business_name || workspace.name;

  return (
    <main className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-xs font-semibold tracking-[.18em] text-violet-300">VISTA GENERAL</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">{businessName}</h1><p className="mt-2 text-sm text-zinc-400">Aquí comienza la gestión de tu negocio con MowBot.</p></div>
        <span className="rounded-full border border-white/10 px-3 py-1.5 text-xs capitalize text-zinc-400">Acceso: {membership.role}</span>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-violet-400/15 bg-[linear-gradient(110deg,rgba(109,70,210,.16),rgba(17,17,27,.92)_58%)] p-5 sm:p-7">
        <div className="flex flex-wrap items-start justify-between gap-5">
          <div className="max-w-xl"><p className="text-xs font-medium text-violet-200">CONFIGURACIÓN INICIAL</p><h2 className="mt-2 text-xl font-semibold">Prepara tu negocio para operar</h2><p className="mt-2 text-sm leading-6 text-zinc-400">Completa la información de tu empresa y prepara la conexión de WhatsApp. MowBot mostrará aquí únicamente actividad real de tus canales.</p></div>
          <div className="min-w-28 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-center"><p className="text-2xl font-semibold tabular-nums">{completion}%</p><p className="mt-1 text-[10px] uppercase tracking-wider text-zinc-500">Perfil listo</p></div>
        </div>
        <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-violet-400 transition-all" style={{ width: `${completion}%` }} /></div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3"><p className="text-xs text-zinc-500">{completedFields} de {profileFields.length} campos principales completados</p><Link href="/app/settings" className="rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-400">Completar perfil <span aria-hidden="true">→</span></Link></div>
      </section>

      <div className="mt-7 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-medium text-zinc-400">Canal de atención</p><span className="rounded-full border border-amber-300/15 bg-amber-300/[.06] px-2.5 py-1 text-[10px] text-amber-200">Pendiente</span></div>
          <div className="mt-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-lg">◉</span><div><h3 className="text-sm font-semibold">WhatsApp Business</h3><p className="mt-1 text-xs text-zinc-500">Conexión y coexistencia</p></div></div>
          <p className="mt-4 text-xs leading-5 text-zinc-500">Todavía no hay un número conectado a este espacio. Podrás preparar la integración sin perder el uso de la aplicación de WhatsApp Business cuando el proveedor lo admita.</p>
          <Link href="/app/channels" className="mt-5 inline-flex text-xs font-medium text-violet-300 hover:text-violet-200">Ver configuración de canales →</Link>
        </section>
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-medium text-zinc-400">Base de conocimiento</p><span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-400">En preparación</span></div>
          <div className="mt-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-lg">▧</span><div><h3 className="text-sm font-semibold">Información del negocio</h3><p className="mt-1 text-xs text-zinc-500">Documentos y respuestas frecuentes</p></div></div>
          <p className="mt-4 text-xs leading-5 text-zinc-500"><span className="font-semibold text-zinc-300">{knowledgeCount ?? 0}</span> documentos guardados. Por ahora se almacenan como borradores y no alimentan respuestas automáticas.</p>
          <Link href="/app/knowledge" className="mt-5 inline-flex text-xs font-medium text-violet-300 hover:text-violet-200">Administrar información →</Link>
        </section>
        <section className="rounded-2xl border border-white/[.08] bg-[#11111b] p-5">
          <div className="flex items-center justify-between"><p className="text-xs font-medium text-zinc-400">Automatización</p><span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-500">No activada</span></div>
          <div className="mt-5 flex items-center gap-3"><span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[.04] text-lg">✳</span><div><h3 className="text-sm font-semibold">Asistentes y reglas</h3><p className="mt-1 text-xs text-zinc-500">Flujos de atención comercial</p></div></div>
          <p className="mt-4 text-xs leading-5 text-zinc-500">Los asistentes se configurarán después de validar el canal, los permisos y la información comercial. No se enviarán respuestas automáticas hasta que actives esa función.</p>
          <span className="mt-5 inline-flex text-xs text-zinc-600">Disponible en una siguiente etapa</span>
        </section>
      </div>

      <section className="mt-7 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="text-sm font-semibold">Datos del espacio</h2><p className="mt-1 text-xs text-zinc-500">Información vinculada a tu cuenta y guardada en Supabase.</p></div><Link href="/app/settings" className="text-xs text-violet-300 hover:text-violet-200">Editar perfil</Link></div>
        <dl className="mt-5 grid gap-5 sm:grid-cols-3"><div><dt className="text-[11px] text-zinc-500">Nombre del espacio</dt><dd className="mt-1 text-sm">{workspace.name}</dd></div><div><dt className="text-[11px] text-zinc-500">Identificador</dt><dd className="mt-1 font-mono text-xs text-zinc-300">{workspace.slug}</dd></div><div><dt className="text-[11px] text-zinc-500">Categoría comercial</dt><dd className="mt-1 text-sm">{profile?.category || "Por configurar"}</dd></div></dl>
      </section>
      <p className="mt-6 text-[11px] leading-5 text-zinc-600">MowBot no muestra métricas, conversaciones ni pedidos de ejemplo como si fueran actividad real. Los indicadores aparecerán cuando los módulos correspondientes estén conectados.</p>
    </main>
  );
}
