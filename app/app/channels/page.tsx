import Link from "next/link";

export default function ChannelsPage() {
  const steps = [
    { number: "01", title: "Revisar tu cuenta de Meta", description: "Verificar el acceso al portafolio comercial y que el negocio pueda administrar su cuenta de WhatsApp." },
    { number: "02", title: "Elegir y autorizar el proveedor", description: "Completar el alta con un proveedor compatible y conceder únicamente los permisos necesarios." },
    { number: "03", title: "Vincular el número con coexistencia", description: "Cuando el proveedor lo permita, conectar el número para trabajar desde MowBot y conservar el uso de WhatsApp Business." },
    { number: "04", title: "Validar mensajes y webhooks", description: "Probar recepción, respuestas, estados y entrega de eventos antes de habilitar automatizaciones." },
  ];

  return (
    <main className="mx-auto max-w-5xl">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div><p className="text-xs font-semibold tracking-[.18em] text-violet-300">CANALES E INTEGRACIONES</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Conecta tus canales</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-400">Centraliza la atención de tus clientes y prepara WhatsApp Business para trabajar junto con tu equipo.</p></div>
        <span className="rounded-full border border-amber-300/20 bg-amber-300/[.06] px-3 py-1.5 text-xs text-amber-200">Configuración pendiente</span>
      </div>

      <section className="mt-8 overflow-hidden rounded-2xl border border-white/[.08] bg-[#11111b]">
        <div className="border-b border-white/[.07] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3"><span className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-400/15 bg-emerald-400/[.06] text-xl text-emerald-300">◉</span><div><h2 className="text-base font-semibold">WhatsApp Business</h2><p className="mt-1 text-xs text-zinc-500">Canal prioritario · Coexistencia</p></div></div>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-zinc-400">Sin conectar</span>
          </div>
          <p className="mt-5 max-w-3xl text-sm leading-6 text-zinc-400">La coexistencia permite que un negocio compatible utilice la aplicación WhatsApp Business y una plataforma conectada mediante la API. Así, el equipo puede mantener su atención habitual mientras incorpora herramientas de gestión y automatización.</p>
        </div>
        <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6">
          <div className="rounded-xl border border-white/[.07] bg-black/15 p-4"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-500">Proveedor en evaluación</p><h3 className="mt-2 text-sm font-semibold">YCloud</h3><p className="mt-2 text-xs leading-5 text-zinc-500">La solicitud de acceso de socio tecnológico está pendiente de respuesta. Esta conexión aún no está disponible en tu espacio.</p><span className="mt-3 inline-flex rounded-full border border-amber-300/15 px-2.5 py-1 text-[10px] text-amber-200">Solicitud pendiente</span></div>
          <div className="rounded-xl border border-white/[.07] bg-black/15 p-4"><p className="text-[10px] font-semibold uppercase tracking-[.14em] text-zinc-500">Estado del canal</p><h3 className="mt-2 text-sm font-semibold">Todavía no hay números vinculados</h3><p className="mt-2 text-xs leading-5 text-zinc-500">No se han guardado credenciales, números ni webhooks. MowBot no enviará ni recibirá mensajes hasta completar y probar la conexión.</p><span className="mt-3 inline-flex rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-zinc-400">Sin actividad</span></div>
        </div>
      </section>

      <section className="mt-8">
        <div><h2 className="text-lg font-semibold">Cómo será la conexión</h2><p className="mt-1 text-xs text-zinc-500">Proceso de preparación. No se ejecuta ningún cambio en tu cuenta de Meta desde esta pantalla.</p></div>
        <ol className="mt-5 grid gap-3 sm:grid-cols-2">
          {steps.map(step => <li key={step.number} className="rounded-xl border border-white/[.07] bg-[#11111b] p-5"><span className="text-xs font-semibold tracking-wider text-violet-300">{step.number}</span><h3 className="mt-3 text-sm font-semibold">{step.title}</h3><p className="mt-2 text-xs leading-5 text-zinc-500">{step.description}</p></li>)}
        </ol>
      </section>

      <section className="mt-8 rounded-2xl border border-violet-400/15 bg-violet-400/[.04] p-5 sm:p-6">
        <h2 className="text-sm font-semibold">Antes de conectar</h2>
        <ul className="mt-3 grid gap-2 text-xs leading-5 text-zinc-400 sm:grid-cols-2"><li>• Acceso administrativo al portafolio comercial de Meta.</li><li>• Un número que cumpla los requisitos del proveedor.</li><li>• Autorización del titular del negocio.</li><li>• Credenciales y eventos de webhook configurados de forma segura.</li></ul>
        <p className="mt-4 border-t border-white/[.07] pt-4 text-[11px] leading-5 text-zinc-500">La disponibilidad de coexistencia depende de los requisitos vigentes de Meta y del proveedor elegido. Antes de activar el canal se comprobará la elegibilidad del número y se realizará una prueba controlada.</p>
      </section>

      <div className="mt-7 flex flex-wrap items-center justify-between gap-3"><Link href="/app" className="text-xs text-violet-300 hover:text-violet-200">← Volver al resumen</Link><Link href="/app/settings" className="rounded-lg border border-white/10 px-4 py-2.5 text-xs text-zinc-300 transition hover:border-violet-400/30 hover:text-white">Revisar perfil del negocio</Link></div>
    </main>
  );
}
