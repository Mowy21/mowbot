import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import ConnectWhatsAppButton from "./connect-whatsapp-button";

export const dynamic = "force-dynamic";

const steps = [
  { number: "01", title: "Revisar tu cuenta de Meta", description: "Verificar el acceso al portafolio comercial y que el negocio pueda administrar su cuenta de WhatsApp." },
  { number: "02", title: "Autorizar la conexión", description: "El titular del negocio inicia sesión en Meta desde la ventana segura de YCloud y concede los permisos solicitados." },
  { number: "03", title: "Comprobar coexistencia", description: "Verificamos si el número es elegible para seguir utilizando WhatsApp Business junto con MowBot." },
  { number: "04", title: "Validar mensajes y webhooks", description: "Probamos recepción, respuestas, estados y sincronización antes de habilitar automatizaciones." },
];

const statusLabels: Record<string, string> = {
  pending: "Autorización en proceso",
  connected: "Conectado",
  action_required: "Requiere atención",
  disconnected: "Desconectado",
  error: "Error de conexión",
};

export default async function ChannelsPage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", userId)
    .limit(1);

  if (membershipError) {
    return <section className="rounded-2xl border border-rose-400/20 bg-[#091a2d] p-6"><h1 className="font-semibold">No pudimos verificar tu espacio</h1><p className="mt-2 text-sm text-zinc-400">Actualiza la página y vuelve a intentarlo.</p></section>;
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: connection, error: connectionError } = await supabase
    .from("channel_connections")
    .select("id, status, coexistence_confirmed, external_account_id, display_phone_number, updated_at")
    .eq("workspace_id", membership.workspace_id)
    .eq("provider", "ycloud")
    .eq("channel", "whatsapp")
    .order("updated_at", { ascending: false })
    .limit(1)
    .maybeSingle();

  const isConnected = connection?.status === "connected";
  const statusLabel = connection ? statusLabels[connection.status] ?? "Estado desconocido" : "Sin conectar";

  return (
    <main className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-xs font-semibold tracking-[.18em] text-cyan-300">CANALES E INTEGRACIONES</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight">Conecta tus canales</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Centraliza la atención de tus clientes y conecta WhatsApp Business con tu equipo.</p>
        </div>
        <span className={`rounded-full border px-3 py-1.5 text-xs ${connectionError ? "border-rose-300/20 bg-rose-300/[.05] text-rose-200" : isConnected ? "border-emerald-300/20 bg-emerald-300/[.05] text-emerald-200" : "border-amber-300/20 bg-amber-300/[.06] text-amber-200"}`}>
          {connectionError ? "Estado no disponible" : statusLabel}
        </span>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-white/[.08] bg-[#11111b]">
        <div className="border-b border-white/[.07] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-400/15 bg-cyan-400/[.06] text-xl text-cyan-300">◉</span>
              <div><h2 className="text-base font-semibold">WhatsApp Business</h2><p className="mt-1 text-xs text-zinc-500">Canal prioritario · Coexistencia sujeta a elegibilidad</p></div>
            </div>
            <span className={`rounded-full border px-3 py-1.5 text-[11px] ${isConnected ? "border-emerald-300/20 bg-emerald-300/[.05] text-emerald-200" : "border-white/10 text-zinc-400"}`}>
              {connectionError ? "No se pudo consultar" : statusLabel}
            </span>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-400">Conecta la cuenta del negocio mediante el registro seguro de YCloud. Si Meta y YCloud confirman que el número es elegible, podrá conservar el uso de la aplicación WhatsApp Business junto con MowBot.</p>
        </div>

        <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
          <div className="rounded-xl border border-cyan-400/15 bg-cyan-400/[.035] p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-500">Proveedor habilitado</p>
            <h3 className="mt-2 text-sm font-semibold">YCloud</h3>
            <p className="mt-2 text-xs leading-5 text-zinc-400">MowBot solicitará un enlace de conexión individual para este espacio de trabajo. No compartas tu contraseña ni claves de Meta con MowBot.</p>
            {connectionError ? (
              <p role="alert" className="mt-4 rounded-lg border border-rose-300/15 bg-rose-300/[.04] p-3 text-xs leading-5 text-rose-200">No pudimos consultar el estado del canal. Por seguridad, actualiza la página antes de iniciar otra conexión.</p>
            ) : isConnected ? (
              <p className="mt-4 rounded-lg border border-emerald-300/15 bg-emerald-300/[.04] p-3 text-xs leading-5 text-emerald-100">La autorización de WhatsApp fue confirmada por YCloud. Antes de activar automatizaciones, completa las pruebas de mensajes y coexistencia.</p>
            ) : (
              <ConnectWhatsAppButton />
            )}
          </div>
          <div className="rounded-xl border border-white/[.07] bg-black/15 p-4">
            <p className="text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-500">Detalles de la conexión</p>
            {connectionError ? (
              <><h3 className="mt-2 text-sm font-semibold">Información temporalmente no disponible</h3><p className="mt-2 text-xs leading-5 text-zinc-500">No mostraremos un estado estimado mientras no podamos consultar la base de datos.</p></>
            ) : connection ? (
              <>
                <h3 className="mt-2 break-words text-sm font-semibold">{connection.display_phone_number || "Número pendiente de identificar"}</h3>
                <p className="mt-2 text-xs leading-5 text-zinc-500">Cuenta de WhatsApp: {connection.external_account_id || "Pendiente de confirmación"}</p>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[.07] pt-3"><span className="text-[11px] text-zinc-500">Coexistencia</span><span className={`rounded-full border px-2.5 py-1 text-[10px] ${connection.coexistence_confirmed ? "border-emerald-300/20 text-emerald-200" : "border-amber-300/20 text-amber-200"}`}>{connection.coexistence_confirmed ? "Confirmada" : "Pendiente de verificación"}</span></div>
                <p className="mt-3 text-[10px] text-zinc-600">Última actualización: {new Date(connection.updated_at).toLocaleString("es-PE", { dateStyle: "medium", timeStyle: "short" })}</p>
              </>
            ) : (
              <><h3 className="mt-2 text-sm font-semibold">Aún no hay una cuenta vinculada</h3><p className="mt-2 text-xs leading-5 text-zinc-500">Cuando YCloud confirme la autorización, el estado y los datos de la cuenta aparecerán aquí.</p><span className="mt-3 inline-flex rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-400">Esperando conexión</span></>
            )}
          </div>
        </div>
      </section>

      <section className="mt-8">
        <div><h2 className="text-lg font-semibold">Qué ocurrirá al conectar</h2><p className="mt-1 text-xs text-zinc-500">El titular del negocio controla y autoriza el acceso a su propia cuenta.</p></div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {steps.map(step => <li key={step.number} className="rounded-xl border border-white/[.07] bg-[#11111b] p-5"><span className="text-xs font-semibold tracking-wider text-cyan-300">{step.number}</span><h3 className="mt-3 text-sm font-semibold">{step.title}</h3><p className="mt-2 text-xs leading-5 text-zinc-500">{step.description}</p></li>)}
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-cyan-400/15 bg-cyan-400/[.04] p-5 sm:p-6">
        <h2 className="text-sm font-semibold">Importante sobre la coexistencia</h2>
        <ul className="mt-3 grid gap-2 text-xs leading-5 text-zinc-400 sm:grid-cols-2"><li>• El negocio debe tener acceso administrativo a su portafolio comercial de Meta.</li><li>• El titular debe autorizar personalmente la conexión.</li><li>• No todos los números o cuentas son necesariamente elegibles.</li><li>• No activaremos automatizaciones hasta probar los eventos y mensajes.</li></ul>
        <p className="mt-4 border-t border-white/[.07] pt-4 text-[11px] leading-5 text-zinc-500">La autorización de WhatsApp Business Platform no confirma por sí sola la coexistencia. MowBot solo la marcará como disponible después de verificar el flujo y las capacidades reales de la cuenta.</p>
      </section>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3"><Link href="/app" className="text-xs text-cyan-300 hover:text-cyan-200">← Volver al resumen</Link><Link href="/app/settings" className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-zinc-300 transition hover:border-cyan-400/30 hover:text-white">Revisar perfil del negocio</Link></div>
    </main>
  );
}
