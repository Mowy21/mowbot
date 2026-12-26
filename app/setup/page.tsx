"use client";

import { FormEvent, useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Bot, Building2, Check, Clock3, MessageCircle, PackagePlus, Save, ShieldCheck, Sparkles } from "lucide-react";

type SetupDraft = {
  businessName: string;
  industry: string;
  description: string;
  location: string;
  hours: string;
  shipping: string;
  products: string;
  faq: string;
  assistantName: string;
  tone: string;
  language: string;
};

const STORAGE_KEY = "mowbot:setup-draft:v1";
const initialDraft: SetupDraft = {
  businessName: "", industry: "", description: "", location: "", hours: "",
  shipping: "", products: "", faq: "", assistantName: "Asistente de ventas",
  tone: "Amable y profesional", language: "Español",
};

type FieldProps = {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
};

function Field({ label, value, onChange, placeholder, multiline = false }: FieldProps) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-medium text-zinc-200">{label}</span>
      {multiline ? (
        <textarea value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} rows={4}
          className="w-full resize-y rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60" />
      ) : (
        <input value={value} onChange={(event) => onChange(event.target.value)} placeholder={placeholder}
          className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-sm text-white outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60" />
      )}
    </label>
  );
}

const steps = [
  { title: "Tu negocio", detail: "Información básica", icon: Building2 },
  { title: "Tu conocimiento", detail: "Qué debe saber la IA", icon: PackagePlus },
  { title: "Tu asistente", detail: "Cómo debe responder", icon: Bot },
  { title: "WhatsApp", detail: "Conexión preparada", icon: MessageCircle },
];

export default function SetupPage() {
  const [draft, setDraft] = useState<SetupDraft>(initialDraft);
  const [step, setStep] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (stored) setDraft({ ...initialDraft, ...JSON.parse(stored) as Partial<SetupDraft> });
    } catch {
      // Ignore invalid local draft and keep the safe defaults.
    }
  }, []);

  function update<K extends keyof SetupDraft>(key: K, value: SetupDraft[K]) {
    setDraft((current) => ({ ...current, [key]: value }));
    setSaved(false);
  }

  function saveDraft() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(draft));
      setSaved(true);
    } catch {
      setSaved(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    saveDraft();
    if (step < steps.length - 1) setStep((current) => current + 1);
  }


  return (
    <main className="min-h-screen bg-[#09090f] px-4 py-8 text-white sm:px-6">
      <div className="mx-auto max-w-5xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 transition hover:text-white">
          <ArrowLeft size={16} /> Volver al panel
        </Link>

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-violet-400/20 bg-violet-400/10 px-3 py-1 text-xs text-violet-200">
              <Sparkles size={13} /> Configuración inicial
            </div>
            <h1 className="text-3xl font-semibold tracking-tight">Preparemos tu asistente</h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-400">Cuéntale a MowBot cómo funciona tu negocio. Esta información será la base de las respuestas de tu asistente.</p>
          </div>
          <div className="rounded-xl border border-amber-400/20 bg-amber-400/5 px-4 py-3 text-xs text-amber-200">
            Prototipo: los datos se guardan solo en este navegador.
          </div>
        </div>

        <div className="mb-7 grid gap-2 sm:grid-cols-4">
          {steps.map((item, index) => {
            const Icon = item.icon;
            const active = index === step;
            const complete = index < step;
            return (
              <button key={item.title} type="button" onClick={() => setStep(index)}
                className={`flex items-center gap-3 rounded-xl border p-3 text-left transition ${active ? "border-violet-400/40 bg-violet-400/10" : "border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.05]"}`}>
                <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${complete ? "bg-emerald-400/15 text-emerald-300" : active ? "bg-violet-400/15 text-violet-200" : "bg-white/[0.05] text-zinc-500"}`}>
                  {complete ? <Check size={17} /> : <Icon size={17} />}
                </span>
                <span><span className="block text-xs font-semibold">{item.title}</span><span className="mt-1 block text-[10px] text-zinc-500">{item.detail}</span></span>
              </button>
            );
          })}
        </div>

        <form onSubmit={submit} className="grid gap-5 lg:grid-cols-[1fr_300px]">
          <section className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-5 sm:p-7">
            {step === 0 && <div className="space-y-5">
              <div><h2 className="text-lg font-semibold">Información del negocio</h2><p className="mt-1 text-xs text-zinc-500">Empecemos por lo que tus clientes necesitan saber.</p></div>
              <Field label="Nombre comercial" value={draft.businessName} onChange={(v) => update("businessName", v)} placeholder="Ej. Mi tienda" />
              <Field label="Rubro o industria" value={draft.industry} onChange={(v) => update("industry", v)} placeholder="Ej. Comercio, restaurante, servicios" />
              <Field label="Descripción del negocio" value={draft.description} onChange={(v) => update("description", v)} placeholder="Qué vendes, a quién atiendes y qué te diferencia..." multiline />
              <Field label="Ciudad o zona de atención" value={draft.location} onChange={(v) => update("location", v)} placeholder="Ej. Lima y envíos a todo el Perú" />
              <Field label="Horarios de atención" value={draft.hours} onChange={(v) => update("hours", v)} placeholder="Ej. Lunes a sábado, 9:00 a 18:00" />
            </div>}

            {step === 1 && <div className="space-y-5">
              <div><h2 className="text-lg font-semibold">Conocimiento del negocio</h2><p className="mt-1 text-xs text-zinc-500">La IA debe responder solo con información que el negocio haya proporcionado.</p></div>
              <Field label="Productos o servicios (uno por línea)" value={draft.products} onChange={(v) => update("products", v)} placeholder={"Producto — precio — descripción\nServicio — precio — condiciones"} multiline />
              <Field label="Envíos, entregas y políticas" value={draft.shipping} onChange={(v) => update("shipping", v)} placeholder="Zonas, tarifas, tiempos, devoluciones y condiciones..." multiline />
              <Field label="Preguntas frecuentes y respuestas" value={draft.faq} onChange={(v) => update("faq", v)} placeholder={"¿Qué medios de pago aceptan? — Yape, transferencia...\n¿Hacen envíos? — Sí, a..."} multiline />
              <div className="rounded-xl border border-sky-400/15 bg-sky-400/5 p-4 text-xs leading-5 text-sky-100/80">Consejo: añade precios, restricciones y excepciones con claridad. Si un dato no está disponible, el asistente deberá pedir ayuda en lugar de inventarlo.</div>
            </div>}

            {step === 2 && <div className="space-y-5">
              <div><h2 className="text-lg font-semibold">Personalidad del asistente</h2><p className="mt-1 text-xs text-zinc-500">Define el estilo de atención de tu negocio.</p></div>
              <Field label="Nombre del asistente" value={draft.assistantName} onChange={(v) => update("assistantName", v)} placeholder="Ej. Asistente de ventas" />
              <label className="block"><span className="mb-2 block text-sm font-medium text-zinc-200">Tono de comunicación</span><select value={draft.tone} onChange={(e) => update("tone", e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 text-sm text-white outline-none focus:border-violet-400/60"><option>Amable y profesional</option><option>Cercano y conversacional</option><option>Formal y corporativo</option><option>Breve y directo</option></select></label>
              <label className="block"><span className="mb-2 block text-sm font-medium text-zinc-200">Idioma principal</span><select value={draft.language} onChange={(e) => update("language", e.target.value)} className="w-full rounded-xl border border-white/10 bg-[#09090f] px-4 py-3 text-sm text-white outline-none focus:border-violet-400/60"><option>Español</option><option>English</option><option>Português</option></select></label>
              <div className="rounded-xl border border-white/[0.07] bg-black/20 p-4"><div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-200"><Bot size={15} /> Vista previa de instrucciones</div><p className="text-xs leading-5 text-zinc-400">Eres {draft.assistantName || "un asistente"} de {draft.businessName || "este negocio"}. Responde en {draft.language.toLowerCase()} con un tono {draft.tone.toLowerCase()}. Usa únicamente la información confirmada del negocio. Si no conoces un dato, no lo inventes y deriva la consulta al equipo.</p></div>
            </div>}

            {step === 3 && <div className="space-y-5">
              <div><h2 className="text-lg font-semibold">Conecta tu WhatsApp</h2><p className="mt-1 text-xs text-zinc-500">Dejamos preparada la experiencia de conexión que usará tu negocio.</p></div>
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/5 p-5">
                <div className="mb-3 flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-400/10 text-emerald-300"><MessageCircle size={22} /></span><div><h3 className="text-sm font-semibold">WhatsApp Business</h3><p className="mt-1 text-[11px] text-zinc-500">Coexistencia cuando Meta y el proveedor confirmen elegibilidad.</p></div></div>
                <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-xs text-zinc-300"><ShieldCheck size={15} className="text-emerald-300" /> Conexión oficial mediante proveedor autorizado</div>
                <button type="button" disabled className="mt-4 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-emerald-500/40 px-4 py-3 text-sm font-semibold text-white/70">Conectar WhatsApp <span className="text-[10px] font-normal">Próximamente</span></button>
              </div>
              <p className="text-xs leading-5 text-zinc-500">La conexión todavía no está activa. Estamos esperando la validación del programa YCloud Tech Partner y no solicitaremos credenciales de WhatsApp hasta tener el flujo oficial habilitado.</p>
            </div>}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-5">
              <button type="button" onClick={() => setStep((current) => Math.max(0, current - 1))} disabled={step === 0} className="rounded-xl border border-white/10 px-4 py-2.5 text-xs text-zinc-300 transition hover:bg-white/5 disabled:opacity-30">Anterior</button>
              <div className="flex items-center gap-2">
                <button type="button" onClick={saveDraft} className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2.5 text-xs text-zinc-300 hover:bg-white/5"><Save size={14} />Guardar borrador</button>
                {step < steps.length - 1 ? <button type="submit" className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-violet-400">Continuar <ArrowRight size={14} /></button> : <Link href="/" className="inline-flex items-center gap-2 rounded-xl bg-violet-500 px-4 py-2.5 text-xs font-semibold text-white hover:bg-violet-400">Volver al panel <ArrowRight size={14} /></Link>}
              </div>
            </div>
            {saved && <p role="status" className="mt-3 text-right text-xs text-emerald-300">Borrador guardado en este navegador.</p>}
          </section>

          <aside className="space-y-4">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11111b] p-5">
              <div className="mb-4 flex items-center gap-2 text-xs font-semibold"><Clock3 size={15} className="text-violet-300" /> Tu configuración</div>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between gap-3"><span className="text-zinc-500">Negocio</span><span className="max-w-[145px] truncate text-right text-zinc-200">{draft.businessName || "Sin configurar"}</span></div>
                <div className="flex justify-between gap-3"><span className="text-zinc-500">Industria</span><span className="max-w-[145px] truncate text-right text-zinc-200">{draft.industry || "Pendiente"}</span></div>
                <div className="flex justify-between gap-3"><span className="text-zinc-500">Productos / servicios</span><span className="text-zinc-200">{draft.products.trim() ? draft.products.split("\n").filter(Boolean).length : 0}</span></div>
                <div className="flex justify-between gap-3"><span className="text-zinc-500">Preguntas frecuentes</span><span className="text-zinc-200">{draft.faq.trim() ? draft.faq.split("\n").filter(Boolean).length : 0}</span></div>
                <div className="flex justify-between gap-3"><span className="text-zinc-500">WhatsApp</span><span className="text-amber-300">No conectado</span></div>
              </div>
            </div>
            <div className="rounded-2xl border border-violet-400/15 bg-violet-400/5 p-5">
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold text-violet-200"><Bot size={15} /> Una IA responsable</div>
              <p className="text-xs leading-5 text-zinc-400">MowBot debe reconocer cuándo no tiene información suficiente. La prioridad es responder con precisión, no inventar para completar una conversación.</p>
            </div>
          </aside>
        </form>
      </div>
    </main>
  );
}
