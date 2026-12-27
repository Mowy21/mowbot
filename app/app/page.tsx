import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowUpRight,
  BookOpen,
  Bot,
  CheckCircle2,
  Inbox,
  Layers,
  MessageSquare,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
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
    return (
      <section className="rounded-3xl border border-rose-400/25 bg-gradient-to-b from-[#1a1024] to-[#0b0d1b] p-6 shadow-xl">
        <h1 className="text-lg font-semibold text-white">No pudimos cargar tu espacio</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Actualiza la página. Si el problema continúa, revisa la conexión con Supabase.
        </p>
      </section>
    );
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .eq("id", membership.workspace_id)
    .single();

  if (workspaceError || !workspace) {
    return (
      <section className="rounded-3xl border border-rose-400/25 bg-gradient-to-b from-[#1a1024] to-[#0b0d1b] p-6 shadow-xl">
        <h1 className="text-lg font-semibold text-white">No pudimos cargar tu negocio</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Comprueba la configuración de la base de datos antes de continuar.
        </p>
      </section>
    );
  }

  const [
    { data: profile },
    { count: knowledgeCount },
    { data: channelConnection, error: channelError },
    { data: assistant, error: assistantError },
    { count: conversationCount, error: conversationError },
  ] = await Promise.all([
    supabase
      .from("business_profiles")
      .select("business_name, category, description, location, business_hours")
      .eq("workspace_id", workspace.id)
      .maybeSingle(),

    supabase
      .from("knowledge_sources")
      .select("id", { count: "exact", head: true })
      .eq("workspace_id", workspace.id),

    supabase
      .from("channel_connections")
      .select("status, coexistence_confirmed, updated_at")
      .eq("workspace_id", workspace.id)
      .eq("provider", "ycloud")
      .eq("channel", "whatsapp")
      .order("updated_at", { ascending: false })
      .limit(1)
      .maybeSingle(),

    supabase
      .from("assistants")
      .select("is_enabled")
      .eq("workspace_id", workspace.id)
      .maybeSingle(),

    supabase
      .from("conversations")
      .select("id", { count: "exact", head: true })
      .eq("workspace_id", workspace.id),
  ]);

  const profileFields = [
    profile?.business_name,
    profile?.category,
    profile?.description,
    profile?.location,
    profile?.business_hours,
  ];

  const completedFields = profileFields.filter((value) => Boolean(value?.trim())).length;
  const completion = Math.round((completedFields / profileFields.length) * 100);
  const businessName = profile?.business_name || workspace.name;

  const channelStatus = channelError
    ? "No disponible"
    : channelConnection?.status === "connected"
      ? channelConnection.coexistence_confirmed
        ? "Conectado · coexistencia confirmada"
        : "Conectado · validar coexistencia"
      : channelConnection?.status === "pending"
        ? "En proceso"
        : channelConnection?.status === "action_required"
          ? "Requiere atención"
          : channelConnection?.status === "error"
            ? "Error de conexión"
            : "Sin conectar";

  const channelTone = channelError
    ? "slate"
    : channelConnection?.status === "connected"
      ? "emerald"
      : "amber";

  const assistantStatus = assistantError
    ? "No disponible"
    : assistant?.is_enabled
      ? "Activado"
      : assistant
        ? "Desactivado"
        : "Sin configurar";

  const modules = [
    {
      eyebrow: "CANALES",
      title: "WhatsApp Business",
      description:
        channelConnection?.status === "connected"
          ? "La cuenta está vinculada. Revisa la coexistencia y completa las pruebas antes de activar automatizaciones."
          : "Conecta la cuenta del negocio y revisa los requisitos de coexistencia con WhatsApp Business.",
      status: channelStatus,
      href: "/app/channels",
      action: "Revisar canal",
      Icon: MessageSquare,
      tone: channelTone,
    },
    {
      eyebrow: "CONTENIDO",
      title: "Base de conocimiento",
      description:
        "Centraliza productos, políticas, envíos y respuestas frecuentes de tu negocio.",
      status: `${knowledgeCount ?? 0} documentos`,
      href: "/app/knowledge",
      action: "Gestionar contenido",
      Icon: BookOpen,
      tone: "cyan",
    },
    {
      eyebrow: "AUTOMATIZACIÓN",
      title: "Asistente del negocio",
      description:
        "Configura el tono, las instrucciones y los criterios de derivación a una persona.",
      status: assistantStatus,
      href: "/app/assistant",
      action: "Configurar asistente",
      Icon: Bot,
      tone: assistant?.is_enabled ? "emerald" : "slate",
    },
    {
      eyebrow: "ATENCIÓN",
      title: "Conversaciones",
      description:
        "Consulta y organiza las conversaciones registradas en tu espacio de trabajo.",
      status: conversationError ? "No disponible" : `${conversationCount ?? 0} conversaciones`,
      href: "/app/inbox",
      action: "Abrir bandeja",
      Icon: Inbox,
      tone: "slate",
    },
  ];

  const kpis = [
    { label: "Documentos", value: String(knowledgeCount ?? 0), accent: "text-cyan-300" },
    { label: "Conversaciones", value: conversationError ? "—" : String(conversationCount ?? 0), accent: "text-white" },
    { label: "Asistente", value: assistantStatus, accent: assistant?.is_enabled ? "text-emerald-300" : "text-slate-300" },
  ];

  return (
    <main className="mx-auto max-w-7xl space-y-8 pb-12">
      {/* Cabecera tipo consola */}
      <header className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-400/10 px-3 py-1 text-[10px] font-bold tracking-[.2em] text-cyan-200">
            <Layers size={12} /> ESPACIO ACTIVO
          </div>
          <h1 className="mt-3 text-3xl font-black tracking-tight text-white sm:text-4xl">
            {businessName}
          </h1>
          <p className="mt-1.5 text-sm text-zinc-400">
            Operación aislada por espacio de trabajo con datos reales de Supabase.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[.04] px-3.5 py-1.5 text-xs capitalize text-zinc-300">
            <ShieldCheck size={14} className="text-cyan-300" /> Rol · {membership.role}
          </span>
          <Link
            href="/app/settings"
            className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/35 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-400/20"
          >
            <Settings size={14} /> Ajustes
          </Link>
        </div>
      </header>

      {/* Banda superior: Hero de preparación + KPIs */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[1.75rem] border border-cyan-300/20 bg-gradient-to-br from-[#0b1f36] via-[#081324] to-[#050a14] p-6 shadow-[0_24px_80px_rgba(0,0,0,.35)] sm:p-8 lg:col-span-8">
          <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-cyan-400/15 blur-3xl" />
          <div className="relative flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.2em] text-cyan-300">
                <Sparkles size={13} /> Preparación del negocio
              </span>
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white">
                Base comercial y estado de canales
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-300">
                Completa los campos clave de tu perfil para que el asistente y los flujos trabajen con información
                verificada.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/app/settings"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-4 py-2.5 text-xs font-extrabold text-slate-950 shadow-lg shadow-cyan-950/40 transition hover:brightness-110"
                >
                  Completar perfil <ArrowUpRight size={15} />
                </Link>
                <Link
                  href="/app/channels"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-xs font-semibold text-white transition hover:border-cyan-300/40"
                >
                  Estado de WhatsApp
                </Link>
              </div>
            </div>

            <div className="w-full shrink-0 rounded-2xl border border-white/10 bg-[#040914]/80 p-5 sm:w-56">
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] font-medium text-zinc-400">Completitud</span>
                <span className="text-2xl font-black tabular-nums text-white">
                  {completion}
                  <span className="text-sm text-cyan-300">%</span>
                </span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-400 transition-all"
                  style={{ width: `${completion}%` }}
                />
              </div>
              <p className="mt-3 flex items-center gap-1.5 text-[11px] text-zinc-400">
                <CheckCircle2 size={13} className="text-cyan-300" />
                {completedFields}/{profileFields.length} datos listos
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 lg:col-span-4 lg:grid-cols-1">
          {kpis.map((item) => (
            <div
              key={item.label}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#081222]/90 p-4 transition hover:border-cyan-300/30"
            >
              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-zinc-500">{item.label}</span>
              <span className={`mt-2 text-lg font-extrabold tracking-tight ${item.accent}`}>{item.value}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Módulos operativos en bento asimétrico */}
      <section aria-labelledby="modulos-heading">
        <div className="mb-4 flex items-center justify-between">
          <h2 id="modulos-heading" className="text-xs font-bold uppercase tracking-[.2em] text-zinc-400">
            Módulos del espacio
          </h2>
          <span className="text-[11px] text-zinc-500">Sincronizado</span>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {modules.map((mod) => {
            const Icon = mod.Icon;
            const badgeClass =
              mod.tone === "amber"
                ? "border-amber-400/25 bg-amber-400/10 text-amber-200"
                : mod.tone === "cyan"
                  ? "border-cyan-400/25 bg-cyan-400/10 text-cyan-200"
                  : mod.tone === "emerald"
                    ? "border-emerald-400/25 bg-emerald-400/10 text-emerald-200"
                    : "border-white/10 bg-white/5 text-zinc-300";

            return (
              <article
                key={mod.title}
                className="group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-gradient-to-b from-[#0c1b30]/90 to-[#070f1d]/95 p-6 transition duration-200 hover:-translate-y-0.5 hover:border-cyan-300/40 hover:shadow-[0_18px_48px_rgba(34,211,238,.12)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl border border-cyan-300/25 bg-cyan-400/10 text-cyan-200 transition group-hover:scale-105">
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="text-[10px] font-bold tracking-[.18em] text-zinc-500">{mod.eyebrow}</p>
                        <h3 className="text-base font-bold text-white">{mod.title}</h3>
                      </div>
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-[10px] font-semibold ${badgeClass}`}>
                      {mod.status}
                    </span>
                  </div>

                  <p className="mt-4 text-xs leading-6 text-zinc-400 sm:text-sm">{mod.description}</p>
                </div>

                <Link
                  href={mod.href}
                  className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-300 transition group-hover:text-cyan-200"
                >
                  {mod.action} <ArrowUpRight size={14} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* Metadatos del workspace */}
      <section className="rounded-3xl border border-white/10 bg-[#071120]/90 p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[.2em] text-zinc-500">Ficha técnica</p>
            <h2 className="mt-1 text-base font-bold text-white">Datos de tu negocio</h2>
          </div>
          <Link
            href="/app/settings"
            className="rounded-xl border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-semibold text-zinc-200 transition hover:border-cyan-300/40"
          >
            Editar perfil
          </Link>
        </div>

        <dl className="mt-5 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-3">
          <div className="rounded-2xl bg-black/25 p-4">
            <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Nombre del espacio</dt>
            <dd className="mt-1.5 text-sm font-semibold text-white">{workspace.name}</dd>
          </div>
          <div className="rounded-2xl bg-black/25 p-4">
            <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Identificador</dt>
            <dd className="mt-1.5 font-mono text-xs text-cyan-200">{workspace.slug}</dd>
          </div>
          <div className="rounded-2xl bg-black/25 p-4">
            <dt className="text-[10px] uppercase tracking-wider text-zinc-500">Categoría comercial</dt>
            <dd className="mt-1.5 text-sm font-semibold text-white">{profile?.category || "Por configurar"}</dd>
          </div>
        </dl>
      </section>

      <p className="text-[11px] leading-5 text-zinc-500">
        Las conversaciones, pedidos y métricas aparecerán cuando sus integraciones estén conectadas. No mostramos
        actividad de ejemplo como si fuera real.
      </p>
    </main>
  );
}