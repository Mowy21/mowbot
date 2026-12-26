import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function WorkspacePage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase.from("workspace_members").select("workspace_id, role").eq("user_id", userId).limit(1);
  if (membershipError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos cargar tu espacio</h1><p className="mt-2 text-sm text-zinc-400">Actualiza la página. Si el problema continúa, revisa la conexión con Supabase.</p></section>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase.from("workspaces").select("id, name, slug").eq("id", membership.workspace_id).single();
  if (workspaceError || !workspace) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos cargar tu negocio</h1><p className="mt-2 text-sm text-zinc-400">Comprueba la configuración de la base de datos antes de continuar.</p></section>;

  const [{ data: profile }, { count: knowledgeCount }] = await Promise.all([
    supabase.from("business_profiles").select("business_name, category, description, location, business_hours").eq("workspace_id", workspace.id).maybeSingle(),
    supabase.from("knowledge_sources").select("id", { count: "exact", head: true }).eq("workspace_id", workspace.id),
  ]);
  const profileFields = [profile?.business_name, profile?.category, profile?.description, profile?.location, profile?.business_hours];
  const completedFields = profileFields.filter(value => Boolean(value?.trim())).length;
  const completion = Math.round((completedFields / profileFields.length) * 100);
  const businessName = profile?.business_name || workspace.name;

  const modules = [
    { eyebrow: "CANALES", title: "WhatsApp Business", description: "Prepara la conexión y revisa los requisitos de coexistencia antes de vincular tu número.", status: "Pendiente", href: "/app/channels", action: "Configurar canal", icon: "◉", tone: "amber" },
    { eyebrow: "CONTENIDO", title: "Base de conocimiento", description: "Centraliza productos, políticas, envíos y respuestas frecuentes de tu negocio.", status: `${knowledgeCount ?? 0} documentos`, href: "/app/knowledge", action: "Gestionar contenido", icon: "▤", tone: "violet" },
    { eyebrow: "AUTOMATIZACIÓN", title: "Asistente del negocio", description: "Configura el tono, las instrucciones y los criterios de derivación a una persona.", status: "Configuración", href: "/app/assistant", action: "Configurar asistente", icon: "✳", tone: "slate" },
    { eyebrow: "ATENCIÓN", title: "Conversaciones", description: "Organiza las conversaciones registradas, revisa su estado y asigna responsables.", status: "Bandeja", href: "/app/inbox", action: "Abrir bandeja", icon: "◌", tone: "slate" },
  ];

  return (
    <main className="mx-auto max-w-6xl">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">VISTA GENERAL</p><h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-[2.1rem]">{businessName}</h1><p className="mt-2 text-sm text-zinc-400">Todo lo importante de tu operación, en un solo lugar.</p></div>
        <span className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[11px] capitalize text-zinc-400">Rol · {membership.role}</span>
      </div>

      <section className="relative mt-8 overflow-hidden rounded-[1.6rem] border border-violet-300/15 bg-[#11111b] p-5 shadow-[0_20px_80px_rgba(0,0,0,.22)] sm:p-7">
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-violet-500/[.13] blur-3xl" />
        <div className="relative grid gap-7 lg:grid-cols-[minmax(0,1fr)_220px] lg:items-center">
          <div className="max-w-2xl"><div className="inline-flex items-center gap-2 rounded-full border border-violet-300/15 bg-violet-300/[.07] px-3 py-1.5 text-[10px] font-medium tracking-wide text-violet-200"><span className="h-1.5 w-1.5 rounded-full bg-violet-300" /> CONFIGURACIÓN INICIAL</div><h2 className="mt-4 text-xl font-semibold sm:text-2xl">Construye una base sólida para tu negocio</h2><p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Completa tu perfil y organiza la información comercial. Después podrás preparar tus canales y automatizaciones con datos reales.</p><Link href="/app/settings" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:bg-violet-400">Completar perfil <span aria-hidden="true">→</span></Link></div>
          <div className="rounded-2xl border border-white/[.08] bg-black/20 p-5">
            <div className="flex items-end justify-between"><span className="text-xs text-zinc-400">Perfil del negocio</span><span className="text-2xl font-semibold tabular-nums">{completion}<span className="text-sm text-zinc-500">%</span></span></div>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/10"><div className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-400 transition-all" style={{ width: `${completion}%` }} /></div>
            <p className="mt-3 text-[11px] text-zinc-500">{completedFields} de {profileFields.length} datos principales completados</p>
          </div>
        </div>
      </section>

      <div className="mt-9 flex items-end justify-between gap-3"><div><p className="text-[10px] font-semibold tracking-[.2em] text-zinc-500">TU OPERACIÓN</p><h2 className="mt-2 text-lg font-semibold">Módulos del espacio</h2></div><span className="text-[10px] text-zinc-600">Estado actual</span></div>
      <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {modules.map((module) => <section key={module.title} className="group flex min-h-[235px] flex-col rounded-2xl border border-white/[.08] bg-[#11111b] p-5 transition hover:-translate-y-0.5 hover:border-violet-300/20 hover:bg-[#141420]">
          <div className="flex items-center justify-between"><span className="text-[9px] font-semibold tracking-[.18em] text-zinc-500">{module.eyebrow}</span><span className={`rounded-full border px-2.5 py-1 text-[10px] ${module.tone === "amber" ? "border-amber-300/15 bg-amber-300/[.05] text-amber-200" : module.tone === "violet" ? "border-violet-300/15 bg-violet-300/[.05] text-violet-200" : "border-white/10 text-zinc-400"}`}>{module.status}</span></div>
          <div className="mt-5 flex items-center gap-3"><span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[.035] text-lg text-violet-200">{module.icon}</span><h3 className="text-sm font-semibold">{module.title}</h3></div>
          <p className="mt-4 flex-1 text-xs leading-6 text-zinc-500">{module.description}</p>
          <Link href={module.href} className="mt-5 inline-flex items-center gap-2 text-xs font-medium text-violet-300 transition group-hover:text-violet-200">{module.action} <span aria-hidden="true">→</span></Link>
        </section>)}
      </div>

      <section className="mt-8 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3"><div><p className="text-[10px] font-semibold tracking-[.18em] text-zinc-500">ESPACIO DE TRABAJO</p><h2 className="mt-2 text-sm font-semibold">Datos de tu negocio</h2><p className="mt-1 text-xs text-zinc-500">Información vinculada a tu cuenta y guardada en Supabase.</p></div><Link href="/app/settings" className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-300 transition hover:bg-white/[.04]">Editar perfil</Link></div>
        <dl className="mt-6 grid gap-5 border-t border-white/[.06] pt-5 sm:grid-cols-3"><div><dt className="text-[10px] uppercase tracking-wide text-zinc-600">Nombre del espacio</dt><dd className="mt-2 text-sm">{workspace.name}</dd></div><div><dt className="text-[10px] uppercase tracking-wide text-zinc-600">Identificador</dt><dd className="mt-2 font-mono text-xs text-zinc-300">{workspace.slug}</dd></div><div><dt className="text-[10px] uppercase tracking-wide text-zinc-600">Categoría comercial</dt><dd className="mt-2 text-sm">{profile?.category || "Por configurar"}</dd></div></dl>
      </section>
      <p className="mt-6 text-[10px] leading-5 text-zinc-600">Las conversaciones, pedidos y métricas aparecerán cuando sus integraciones estén conectadas. No mostramos actividad de ejemplo como si fuera real.</p>
    </main>
  );
}
