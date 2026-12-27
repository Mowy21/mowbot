"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  Cloud,
  Copy,
  Mail,
  Menu,
  MessageCircle,
  Play,
  Rocket,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Store,
  Workflow,
  X,
  Zap,
} from "lucide-react";

const CARD_OTTERS = {
  conv: "/referencias/mowy-perch.jpg",
  biz: "/referencias/mowy-note.jpg",
  kb: "/referencias/mowy-stars.jpg",
  auto: "/referencias/mowy-wave.jpg",
  sec: "/referencias/mowy-shield.jpg",
  step1: "/referencias/mowy-wave.jpg",
  step2: "/referencias/mowy-note.jpg",
  step3: "/referencias/mowy-cheer.jpg",
  plan1: "/referencias/mowy-perch.jpg",
  plan2: "/referencias/mowy-crown.jpg",
  plan3: "/referencias/mowy-shield.jpg",
} as const;

type MowyMoodId = "atenta" | "rapida" | "cuidada";
type ScenarioKey = "catalogo" | "envios" | "humano";

interface ChatMessage {
  from: "client" | "bot";
  text: string;
}

interface Conversation {
  title: string;
  meta: string;
  badge: string;
  messages: ChatMessage[];
}

const features = [
  { icon: MessageCircle, title: "Conversaciones", text: "Atiende y organiza a tus clientes con historial visible." },
  { icon: ChartNoAxesCombined, title: "Gestión de negocios", text: "Controla tu operación diaria desde un panel unificado." },
  { icon: BookOpen, title: "Base de conocimiento", text: "Tu asistente aprende de productos, precios y políticas." },
  { icon: Settings, title: "Automatizaciones", text: "Crea, valida y activa flujos sin perder control humano." },
  { icon: ShieldCheck, title: "Seguridad", text: "Tu información y reglas de derivación bajo tu control." },
];

const steps = [
  {
    num: "01",
    icon: Store,
    title: "Registra tu negocio",
    text: "Crea tu cuenta y configura tu espacio de trabajo en minutos.",
  },
  {
    num: "02",
    icon: BookOpen,
    title: "Añade tu información",
    text: "Carga tus productos, políticas y personaliza tus respuestas.",
  },
  {
    num: "03",
    icon: Rocket,
    title: "Empieza a crecer",
    text: "Valida tus flujos, activa tu asistente y deriva cuando haga falta.",
  },
];

const mowyMoods: {
  id: MowyMoodId;
  label: string;
  src: string;
  copy: string;
  cards: { title: string; text: string }[];
}[] = [
  {
    id: "atenta",
    label: "Atenta",
    src: "/referencias/mowy-atenta.jpeg",
    copy: "Mowy representa la cercanía de MowBot: responde con base en tu catálogo, mantiene visible el contexto y cede el turno a tu equipo cuando el caso lo requiere.",
    cards: [
      { title: "Tono humano", text: "Saluda y orienta con la voz de tu marca." },
      { title: "Base al día", text: "Consulta políticas y productos configurados." },
      { title: "Cierre claro", text: "Confirma el siguiente paso sin rodeos." },
    ],
  },
  {
    id: "rapida",
    label: "Flujos",
    src: "/referencias/mowy-flujos.jpg",
    copy: "En modo flujos, Mowy organiza respuestas frecuentes y pasos de validación sin activar automatizaciones a ciegas.",
    cards: [
      { title: "Borrador seguro", text: "Valida reglas antes de ponerlas en marcha." },
      { title: "Orden por etapas", text: "Separa consultas comunes de casos especiales." },
      { title: "Control manual", text: "Pausa o ajusta flujos cuando lo necesites." },
    ],
  },
  {
    id: "cuidada",
    label: "Derivación",
    src: "/referencias/mowy-derivacion.jpg",
    copy: "Cuando un cliente pide soporte o cambios de plan, Mowy deriva el hilo a tu equipo con el historial listo.",
    cards: [
      { title: "Contexto intacto", text: "El asesor ve lo conversado sin repetir." },
      { title: "Criterio humano", text: "Cambios de plan y soporte van a personas." },
      { title: "Cercanía real", text: "Acompaña el traspaso con claridad." },
    ],
  },
];

const initialConversations: Conversation[] = [
  {
    title: "Valeria M. · Producto",
    meta: "Canal: WhatsApp Business · Estado: IA asistida",
    badge: "Activo",
    messages: [
      { from: "client", text: "Hola, ¿qué diferencia hay entre Inicial, Crecimiento y Profesional?" },
      {
        from: "bot",
        text: "Cada nivel suma posibilidades para personalizar la atención y ordenar procesos; Inicial incluye 1 número de WhatsApp, Crecimiento 2 y Profesional 3.",
      },
    ],
  },
  {
    title: "Carlos R. · Envío",
    meta: "Canal: WhatsApp Business · Estado: Base de conocimiento",
    badge: "18m",
    messages: [
      { from: "client", text: "¿Realizan envíos a provincia?" },
      {
        from: "bot",
        text: "Responderá en base a la configuración cargada en tu espacio o derivará el hilo a tu equipo.",
      },
    ],
  },
  {
    title: "Andrea T. · Soporte",
    meta: "Canal: WhatsApp Business · Estado: Derivada a persona",
    badge: "Humano",
    messages: [
      { from: "client", text: "Necesito confirmar un ajuste de periodo en mi cuenta." },
      {
        from: "bot",
        text: "Conversación derivada a un asesor humano para confirmar disponibilidad antes del cambio.",
      },
    ],
  },
];

const scenarios: Record<ScenarioKey, { label: string; user: string; reply: string }> = {
  catalogo: {
    label: "Catálogo",
    user: "¿Tienen prueba gratis en Crecimiento?",
    reply: "No. Los 7 días de prueba gratuita aplican solo al plan Inicial en el primer registro.",
  },
  envios: {
    label: "Envíos",
    user: "¿Puedo validar un flujo antes de activarlo?",
    reply: "Sí, los flujos pueden configurarse y probarse antes de ponerlos en funcionamiento.",
  },
  humano: {
    label: "Derivación",
    user: "Quiero hablar con soporte.",
    reply: "Puedes escribir a MowBotOfficial@gmail.com o pulsar 'Derivar a persona' aquí arriba.",
  },
};

const faqs = [
  {
    q: "¿Qué es MowBot?",
    a: "MowBot es una plataforma de gestión y automatización para negocios. Reúne conversaciones, asistentes con IA, información comercial y herramientas de operación en un mismo espacio.",
  },
  {
    q: "¿Cómo funciona la prueba gratuita?",
    a: "Los 7 días de prueba gratuita corresponden únicamente al plan Inicial. Se ofrecen una sola vez por cuenta, durante el primer registro. Los planes Crecimiento y Profesional no incluyen periodo de prueba.",
  },
  {
    q: "¿Qué cambia entre los planes?",
    a: "Cada nivel suma posibilidades para personalizar la atención y ordenar procesos. Como referencia de capacidad, Inicial incluye 1 número de WhatsApp, Crecimiento incluye 2 y Profesional incluye 3.",
  },
  {
    q: "¿Puedo seguir usando WhatsApp Business?",
    a: "La coexistencia con la aplicación WhatsApp Business es una prioridad. Depende de que el número, la cuenta y el proceso de incorporación cumplan los requisitos de Meta y del proveedor.",
  },
  {
    q: "¿MowBot garantiza que la IA responderá todo?",
    a: "No. Responderá en base a la configuración: la IA responde según la información que configures, por lo que conviene revisar respuestas, actualizar la base de conocimiento y derivar a una persona cuando sea necesario.",
  },
  {
    q: "¿Las automatizaciones vienen activadas?",
    a: "No necesariamente. Puedes configurar y validar tus flujos antes de activarlos. Tú mantienes el control sobre cuándo ponerlos en funcionamiento.",
  },
  {
    q: "¿Cómo puedo solicitar ayuda?",
    a: "Escríbenos a MowBotOfficial@gmail.com. Añadiremos un canal de WhatsApp de soporte cuando esté disponible.",
  },
  {
    q: "¿Puedo cambiar de plan?",
    a: "Puedes escribirnos para consultar las opciones de ampliación o cambio de plan. La disponibilidad y el ajuste de periodo se confirmarán antes de realizar cualquier cambio.",
  },
];

function MowyBadge({
  src,
  className = "h-11 w-11 sm:h-12 sm:w-12",
}: {
  src: string;
  className?: string;
}) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      onError={(e) => {
        e.currentTarget.src = "/referencias/mowy-atenta.jpeg";
      }}
      className={`mow-float shrink-0 rounded-2xl border border-cyan-300/40 bg-[#071525] object-cover shadow-[0_0_20px_rgba(34,211,238,.28)] ${className}`}
    />
  );
}

function BorderTopper({
  src,
  side = "right",
  label,
}: {
  src: string;
  side?: "left" | "right";
  label?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute -top-7 z-20 flex items-center gap-1.5 ${
        side === "left" ? "left-4 -rotate-3" : "right-4 rotate-3"
      }`}
    >
      <span className="h-2.5 w-2.5 rounded-full border border-cyan-300/60 bg-cyan-300/25 shadow-[0_0_12px_rgba(34,211,238,.7)]" />
      <img
        src={src}
        alt=""
        onError={(e) => {
          e.currentTarget.src = "/referencias/mowy-atenta.jpeg";
        }}
        className="h-12 w-12 rounded-2xl border-2 border-cyan-300/50 bg-[#071525] object-cover shadow-[0_10px_26px_rgba(34,211,238,.32)] sm:h-14 sm:w-14"
      />
      {label && (
        <span className="rounded-full border border-cyan-300/30 bg-[#071525]/95 px-2 py-0.5 text-[9px] font-bold text-cyan-200">
          {label}
        </span>
      )}
    </div>
  );
}

function Brand() {
  return (
    <img
      src="/mowbot-logo.svg"
      alt="MowBot Business OS"
      className="h-10 w-auto max-w-[168px] object-contain sm:h-11"
    />
  );
}

const productPillars = [
  { tag: "CANALES", title: "Coexistencia bajo tu control", desc: "Prepara la incorporación de WhatsApp Business y revisa el estado de cada línea sin perder el historial.", badge: "Configuración guiada" },
  { tag: "CONTEXTO", title: "Respuestas basadas en tu configuración", desc: "Conecta catálogo, políticas y criterios de atención para que el asistente responda dentro de tus límites.", badge: "Revisión humana" },
  { tag: "OPERACIÓN", title: "Derivación limpia a tu equipo", desc: "Cede el turno a una persona cuando el caso lo requiera, manteniendo el contexto visible para todos.", badge: "Trazabilidad" },
];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [mowyMood, setMowyMood] = useState<MowyMoodId>("atenta");
  const [mowyPulse, setMowyPulse] = useState(false);
  const [activePillar, setActivePillar] = useState(0);
  const [flowActive, setFlowActive] = useState(false);
  const [activeScenario, setActiveScenario] = useState<ScenarioKey>("catalogo");
  const [activeConvIdx, setActiveConvIdx] = useState(0);
  const [conversations, setConversations] = useState<Conversation[]>(initialConversations);
  const [handedOff, setHandedOff] = useState<boolean[]>([false, false, false]);
  const [chatInput, setChatInput] = useState("");
  const [authModalMode, setAuthModalMode] = useState<"login" | "trial" | null>(null);
  const [authEmail, setAuthEmail] = useState("");
  const [authCompany, setAuthCompany] = useState("");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const notify = (msg: string) => {
    setToastMessage(msg);
    const win = window as unknown as { __mowToast?: number };
    window.clearTimeout(win.__mowToast);
    win.__mowToast = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const handleMoodChange = (mood: MowyMoodId) => {
    setMowyMood(mood);
    setMowyPulse(true);
    window.setTimeout(() => setMowyPulse(false), 260);
  };

  const handleScenario = (key: ScenarioKey) => {
    setActiveScenario(key);
    const sc = scenarios[key];
    setConversations((prev) =>
      prev.map((conv, idx) =>
        idx === activeConvIdx
          ? {
              ...conv,
              messages: [
                ...conv.messages,
                { from: "client", text: sc.user },
                { from: "bot", text: sc.reply },
              ],
            }
          : conv
      )
    );
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const q = chatInput.trim();
    if (!q) return;

    const lower = q.toLowerCase();
    let reply =
      "Vista previa local sin conexión a servicios reales. La IA responderá en base a la configuración; para soporte o cambios de plan, escribe a MowBotOfficial@gmail.com.";
    if (lower.includes("prueba") || lower.includes("gratis")) {
      reply = "Los 7 días de prueba gratuita corresponden únicamente al plan Inicial (una vez por cuenta).";
    } else if (lower.includes("numero") || lower.includes("whatsapp") || lower.includes("plan")) {
      reply =
        "Cada nivel suma posibilidades para personalizar la atención y ordenar procesos; Inicial incluye 1 número de WhatsApp, Crecimiento 2 y Profesional 3.";
    }

    setConversations((prev) =>
      prev.map((conv, idx) =>
        idx === activeConvIdx
          ? {
              ...conv,
              messages: [
                ...conv.messages,
                { from: "client", text: q },
                { from: "bot", text: reply },
              ],
            }
          : conv
      )
    );
    setChatInput("");
  };

  const handleHandoff = () => {
    setHandedOff((prev) => prev.map((v, idx) => (idx === activeConvIdx ? true : v)));
    notify("Conversación marcada para derivación a asesor humano.");
  };

  const handleCopyEmail = async () => {
    const email = "MowBotOfficial@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Fallback silencioso
    }
    notify("Correo MowBotOfficial@gmail.com copiado.");
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthModalMode(null);
    setAuthEmail("");
    setAuthCompany("");
    notify("Datos registrados en vista previa. Usa /login para acceder a tu cuenta.");
  };

  const currentConv = conversations[activeConvIdx];
  const currentMood = mowyMoods.find((m) => m.id === mowyMood) ?? mowyMoods[0];

  return (
    <main className="min-h-screen overflow-x-clip bg-[#040914] text-slate-100 antialiased selection:bg-cyan-400/25 selection:text-cyan-200">
      <style jsx global>{`
        @keyframes mowFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-7px); } }
        @keyframes mowPulseRing { 0%, 100% { opacity: 0.45; transform: scale(1); } 50% { opacity: 0.92; transform: scale(1.04); } }
        @keyframes mowShimmer { 0% { background-position: -200% 0; } 100% { background-position: 200% 0; } }
        .mow-float { animation: mowFloat 5.5s ease-in-out infinite; }
        .mow-ring { animation: mowPulseRing 4.2s ease-in-out infinite; }
        .mow-shimmer { background-size: 200% 100%; animation: mowShimmer 7s linear infinite; }
      `}</style>
      {/* Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-cyan-300/30 bg-[#0c1d34]/95 px-4 py-3 text-sm font-medium text-cyan-100 shadow-2xl backdrop-blur-xl"
        >
          <span className="h-2 w-2 rounded-full bg-cyan-300" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modal de acceso / prueba */}
      {authModalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="auth-title"
        >
          <div className="relative w-full max-w-md rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/95 to-[#081120]/95 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
            <button
              type="button"
              onClick={() => setAuthModalMode(null)}
              aria-label="Cerrar ventana"
              className="absolute right-5 top-5 rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition hover:border-cyan-300/40 hover:text-white"
            >
              <X size={16} />
            </button>
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
              <Sparkles size={14} />
              <span>{authModalMode === "trial" ? "Prueba 7 días · Plan Inicial" : "Acceso a MowBot OS"}</span>
            </div>
            <h3 id="auth-title" className="mt-4 text-2xl font-bold text-white">
              {authModalMode === "trial" ? "Activa tu prueba de 7 días" : "Inicia sesión en tu espacio"}
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              Conecta tu negocio y gestiona tus conversaciones desde un solo lugar.
            </p>
            <form onSubmit={handleAuthSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="auth-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Correo de trabajo
                </label>
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="equipo@tunegocio.com"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040914]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="auth-company"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-400"
                >
                  Nombre del negocio
                </label>
                <input
                  id="auth-company"
                  type="text"
                  required
                  value={authCompany}
                  onChange={(e) => setAuthCompany(e.target.value)}
                  placeholder="Ej. Clínica Surco / Tienda Mow"
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#040914]/80 px-4 py-3 text-sm text-white placeholder-slate-500 focus:border-cyan-300 focus:outline-none"
                />
              </div>
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-3.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:brightness-110"
                >
                  Continuar
                </button>
                <Link
                  href="/login"
                  className="inline-flex items-center justify-center rounded-xl border border-cyan-300/35 bg-cyan-400/10 px-5 py-3.5 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400/20"
                >
                  Ir a /login
                </Link>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#040914]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" aria-label="MowBot inicio" className="flex shrink-0 items-center gap-2.5">
            <Brand />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Navegación principal">
            <a
              href="#inicio"
              className="rounded-full px-4 py-2 text-sm font-medium text-cyan-200 transition hover:bg-white/5"
            >
              Inicio
            </a>
            <a
              href="#funciones"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Características
            </a>
            <a
              href="#producto"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Producto
            </a>
            <a
              href="#planes"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Planes
            </a>
            <a
              href="#soporte"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              FAQ
            </a>
            <a
              href="#mowy"
              className="rounded-full px-4 py-2 text-sm font-medium text-cyan-200/90 transition hover:bg-cyan-400/10 hover:text-cyan-200"
            >
              Mowy
            </a>
            <a
              href="#contacto"
              className="rounded-full px-4 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5 hover:text-white"
            >
              Contacto
            </a>
          </nav>

          <div className="hidden items-center gap-3 sm:flex">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-sm font-bold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:-translate-y-0.5"
            >
              Iniciar sesión
              <ArrowRight size={16} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuOpen}
            className="rounded-xl border border-white/15 bg-white/5 p-2.5 text-slate-200 lg:hidden"
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <div className="border-t border-white/10 bg-[#071120] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-1">
              <a onClick={() => setMenuOpen(false)} href="#inicio" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                Inicio
              </a>
              <a onClick={() => setMenuOpen(false)} href="#funciones" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                Características
              </a>
              <a onClick={() => setMenuOpen(false)} href="#producto" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                Producto
              </a>
              <a onClick={() => setMenuOpen(false)} href="#planes" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                Planes
              </a>
              <a onClick={() => setMenuOpen(false)} href="#soporte" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                FAQ
              </a>
              <a onClick={() => setMenuOpen(false)} href="#mowy" className="rounded-xl px-4 py-2.5 text-sm text-cyan-200 hover:bg-cyan-400/10">
                Mowy
              </a>
              <a onClick={() => setMenuOpen(false)} href="#contacto" className="rounded-xl px-4 py-2.5 text-sm text-slate-200 hover:bg-white/5">
                Contacto
              </a>
              <Link
                href="/login"
                className="mt-2 rounded-xl bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950"
              >
                Iniciar sesión
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Hero */}
      <section
        id="inicio"
        className="relative overflow-x-clip border-b border-white/10 bg-[linear-gradient(to_right,rgba(103,232,249,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(103,232,249,0.04)_1px,transparent_1px)] [background-size:48px_48px] py-12 sm:py-20"
      >
        <div className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-cyan-500/15 blur-[120px]" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-blue-600/15 blur-[130px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200">
                <Zap size={14} /> Tu negocio, más inteligente que nunca
              </div>
              <h1 className="mt-6 text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl">
                Automatiza. Conecta.{" "}
                <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-blue-400 bg-clip-text text-transparent">
                  Crece.
                </span>
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
                MowBot reúne conversaciones, asistentes con IA, base de conocimiento y automatizaciones en una interfaz
                limpia y rápida. Diseñada para operar sin fricción y escalar con tu equipo.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setAuthModalMode("trial")}
                  className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-6 py-3.5 text-sm font-bold text-slate-950 shadow-xl shadow-cyan-500/20 transition hover:-translate-y-0.5"
                >
                  <Rocket size={16} /> Comenzar prueba (7 días · Inicial)
                </button>
                <a
                  href="#producto"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
                >
                  <Play size={16} className="text-cyan-300" /> Ver demo interactiva
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck size={16} className="text-cyan-300" /> Coexistencia WhatsApp Business
                </span>
                <span className="inline-flex items-center gap-2">
                  <Workflow size={16} className="text-cyan-300" /> Flujos bajo tu control
                </span>
                <span className="inline-flex items-center gap-2">
                  <Cloud size={16} className="text-cyan-300" /> Listo para Next.js / Pages
                </span>
              </div>
            </div>

            <div className="relative flex min-h-[420px] items-center justify-center lg:col-span-5">
              <div className="mow-ring pointer-events-none absolute left-1/2 top-1/2 h-[310px] w-[310px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/25 shadow-[0_0_56px_rgba(34,211,238,.2)] sm:h-[370px] sm:w-[370px] lg:h-[390px] lg:w-[390px]" />
              <div className="mow-float relative z-10 flex h-[340px] w-[340px] items-center justify-center overflow-hidden rounded-full border border-cyan-300/25 bg-gradient-to-b from-cyan-400/15 via-[#081b31] to-[#040914] p-2 shadow-[0_24px_60px_rgba(34,211,238,.25)] sm:h-[400px] sm:w-[400px] lg:h-[420px] lg:w-[420px]">
                <img src="/referencias/mowy-atenta.jpeg" alt="Mascota oficial de MowBot" className="h-full w-full rounded-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="funciones" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <MowyBadge src="/referencias/mowy-note.jpg" className="h-12 w-12 sm:h-14 sm:w-14" />
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Capacidades principales</p>
              <h2 className="mt-1 text-3xl font-bold text-white sm:text-4xl">Todo tu ecosistema de atención en un solo lugar</h2>
            </div>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <article
                  key={f.title}
                  className="relative overflow-visible rounded-2xl border border-cyan-300/15 bg-gradient-to-b from-[#0e1b30]/80 to-[#081120]/95 p-5 pt-8 transition duration-200 hover:-translate-y-1 hover:border-cyan-300/45 hover:shadow-[0_18px_44px_-14px_rgba(34,211,238,0.28)]"
                >
                  <BorderTopper src={CARD_OTTERS[(["conv", "biz", "kb", "auto", "sec"] as const)[features.indexOf(f)]]} side={features.indexOf(f) % 2 === 0 ? "right" : "left"} />
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-cyan-400/15 text-cyan-300">
                    <Icon size={20} />
                  </div>
                  <div className="mt-4 flex items-center gap-2">
                    <MowyBadge src="/referencias/mowy-note.jpg" className="h-8 w-8 rounded-xl" />
                    <h3 className="text-xs font-bold text-white sm:text-sm">{f.title}</h3>
                  </div>
                  <p className="mt-1.5 text-sm text-slate-300">{f.text}</p>
                </article>
              );
            })}
          </div>

          <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-cyan-300/20 bg-[#061426]/85 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <img src="/referencias/mowy-mini.jpg" alt="" className="h-9 w-9 rounded-xl border border-cyan-300/30 object-cover" />
              <p className="text-xs text-slate-300 sm:text-sm">Los flujos no se activan solos: tú decides cuándo probarlos y cuándo derivar.</p>
            </div>
            <a href="#mowy" className="text-xs font-bold text-cyan-300 hover:underline">Ver modos de Mowy</a>
          </div>
        </div>
      </section>

      {/* Mowy Mascot Showcase */}
      <section id="mowy" className="relative overflow-x-clip border-t border-white/10 py-16 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.28)_0%,rgba(56,189,248,0.08)_52%,transparent_72%)] blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-8 rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/85 to-[#081120]/95 p-6 shadow-2xl backdrop-blur-xl transition duration-200 hover:border-cyan-300/40 sm:p-10 lg:grid-cols-12">
            <div className="flex flex-col items-center justify-center lg:col-span-5">
              <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-cyan-300/30 bg-gradient-to-b from-cyan-400/15 via-[#081120] to-[#040914] p-2 shadow-[0_0_50px_rgba(34,211,238,0.18)] sm:h-72 sm:w-72">
                <img
                  src={currentMood.src}
                  alt={`Mowy en modo ${currentMood.label}`}
                  className={`h-full w-full rounded-full object-cover transition duration-300 ${
                    mowyPulse ? "scale-105" : "scale-100"
                  }`}
                />
                <span className="absolute -bottom-3 rounded-lg border border-white/25 bg-[#070c14]/95 px-4 py-1 text-sm font-bold tracking-wider text-cyan-200 shadow-lg">
                  Mowy
                </span>
              </div>
              <div className="mt-7 flex flex-wrap justify-center gap-2" role="group" aria-label="Estados visuales de Mowy">
                {mowyMoods.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleMoodChange(m.id)}
                    className={
                      mowyMood === m.id
                        ? "rounded-full border border-cyan-300/50 bg-cyan-400/20 px-3.5 py-1.5 text-xs font-semibold text-cyan-100 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition"
                        : "rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:border-cyan-300/40"
                    }
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/30 bg-cyan-400/10 px-3.5 py-1 text-xs font-semibold text-cyan-200">
                <Sparkles size={14} /> Identidad de marca · Tu nutria aliada
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Mowy acompaña cada conversación con calidez y criterio
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">{currentMood.copy}</p>
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                {currentMood.cards.map((card) => (
                  <div key={card.title} className="rounded-2xl border border-cyan-300/15 bg-gradient-to-b from-[#0c2238]/90 to-[#040914]/90 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-300/50 hover:shadow-[0_16px_38px_rgba(34,211,238,.2)]">
                    <div className="flex items-center gap-2">
                      <MowyBadge src="/referencias/mowy-note.jpg" className="h-6 w-6" />
                      <p className="text-xs font-bold text-cyan-300">{card.title}</p>
                    </div>
                    <p className="mt-1.5 text-xs text-slate-300">{card.text}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Product Workspace */}
      <section id="producto" className="relative z-10 mx-auto mt-10 max-w-[1500px] rounded-[30px] border border-blue-200/15 bg-gradient-to-br from-[#0b2944] via-[#081d34] to-[#061426] px-5 pb-12 pt-12 shadow-[0_22px_65px_rgba(0,0,0,.28)] sm:px-8 sm:pt-14 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-3.5">
            <MowyBadge src="/referencias/mowy-note.jpg" className="h-12 w-12 sm:h-14 sm:w-14" />
            <div>
              <p className="text-[10px] font-bold tracking-[.18em] text-cyan-200">ASÍ SE VE MOWBOT</p>
              <h2 className="mt-1 text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                Cada conversación, con el <span className="text-cyan-300">contexto de tu negocio.</span>
              </h2>
            </div>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Pilares del producto">
            {productPillars.map((pillar, idx) => (
              <button key={pillar.tag} type="button" onClick={() => setActivePillar(idx)} className={activePillar === idx ? "rounded-xl border border-cyan-300/60 bg-cyan-400/20 px-4 py-2 text-xs font-bold text-cyan-100 shadow-[0_0_22px_rgba(34,211,238,.25)] transition" : "rounded-xl border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 transition hover:border-cyan-300/40"}>{pillar.tag}</button>
            ))}
          </div>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {productPillars.map((pillar, idx) => (
            <button key={pillar.title} type="button" onClick={() => setActivePillar(idx)} className={`group rounded-3xl border p-6 text-left transition duration-300 hover:-translate-y-1 ${idx === activePillar ? "border-cyan-300/60 bg-gradient-to-b from-cyan-400/15 to-[#071525] shadow-[0_18px_50px_rgba(34,211,238,.22)]" : "border-white/10 bg-[#071525]/80 hover:border-cyan-300/35"}`}>
              <div className="flex items-center justify-between text-[11px] font-bold tracking-wider text-cyan-300"><span>{pillar.tag}</span><span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 text-[10px] text-slate-200">{pillar.badge}</span></div>
              <h3 className="mt-4 text-lg font-bold text-white">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.desc}</p>
            </button>
          ))}
        </div>
        <div className="mt-6 flex flex-col gap-4 rounded-2xl border border-cyan-300/20 bg-[#061426]/85 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div><p className="text-xs font-bold uppercase tracking-wider text-cyan-300">Enfoque seleccionado · {productPillars[activePillar].tag}</p><p className="mt-1 text-sm text-slate-200">{productPillars[activePillar].title}</p></div>
          <Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 px-5 py-2.5 text-xs font-extrabold text-slate-950 transition hover:brightness-110">Explorar MowBot <ArrowRight size={15} /></Link>
        </div>
      </section>

      {/* Steps */}
      <section id="como-funciona" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center gap-3">
            <MowyBadge src="/referencias/mowy-cheer.jpg" className="h-14 w-14 sm:h-16 sm:w-16" />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Puesta en marcha</p>
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Listo en 3 pasos</h2>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {steps.map((st) => {
              const Icon = st.icon;
              return (
                <div
                  key={st.num}
                  className="relative overflow-visible rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/80 to-[#081120]/95 p-6 pt-9 backdrop-blur-xl"
                >
                  <BorderTopper src={CARD_OTTERS[st.num === "01" ? "step1" : st.num === "02" ? "step2" : "step3"]} side={st.num === "02" ? "left" : "right"} />
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-400/15 text-sm font-bold text-cyan-300">
                      {st.num}
                    </span>
                    <Icon size={20} className="text-cyan-300" />
                  </div>
                  <div className="mt-4 flex items-center gap-2.5">
                    <MowyBadge src="/referencias/mowy-cheer.jpg" className="h-9 w-9 rounded-xl" />
                    <h3 className="text-lg font-bold text-white">{st.title}</h3>
                  </div>
                  <p className="mt-2 text-sm text-slate-300">{st.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Plans */}
      <div className="mx-auto -mb-3 w-full max-w-4xl overflow-hidden rounded-t-3xl border-x border-t border-cyan-300/25 bg-[#061426]/90">
  <img
    src="/referencias/mowy-rail-strip.jpg"
    alt=""
    aria-hidden="true"
    className="h-16 w-full object-cover object-bottom opacity-95 sm:h-20"
  />
</div>
<section id="planes" className="border-y border-white/10 bg-[#081120]/40 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3.5">
              <MowyBadge src="/referencias/mowy-crown.jpg" className="h-12 w-12 sm:h-14 sm:w-14" />
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Planes y capacidad</p>
                <h2 className="mt-1 text-3xl font-bold text-white sm:text-4xl">Personalización y orden de procesos en cada nivel</h2>
              </div>
            </div>
            <p className="text-xs text-slate-400">Ciclo de 30 días · Prueba gratuita de 7 días exclusiva para Inicial (1 vez por cuenta).</p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="relative flex flex-col justify-between overflow-visible rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/80 to-[#081120]/95 p-7 pt-10 backdrop-blur-xl">
              <BorderTopper src={CARD_OTTERS.plan1} side="right" />

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Inicial</h3>
                  <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-200">
                    7 días prueba
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">Ideal para validar atención asistida con tu primer canal.</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Base de conocimiento inicial y respuestas guía
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Derivación manual a equipo
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Ciclo de 30 días · 7 días de prueba gratuita (solo Inicial)</li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Incluye 1 número de WhatsApp
                  </li>
                </ul>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalMode("trial")}
                className="mt-8 w-full rounded-xl border border-cyan-300/40 bg-cyan-400/10 py-3 text-sm font-bold text-cyan-200 transition hover:bg-cyan-400/20"
              >
                Probar Inicial
              </button>
            </div>

            <div className="relative flex flex-col justify-between overflow-visible rounded-3xl border border-cyan-300/50 bg-gradient-to-b from-cyan-400/15 to-[#081120] p-7 pt-10 shadow-2xl shadow-cyan-500/10">
              <BorderTopper src={CARD_OTTERS.plan2} side="left" />
              <img
                src="/referencias/mowy-corner.jpg"
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute -right-2 -top-2 h-14 w-14 rounded-tl-xl rounded-br-3xl border border-cyan-300/35 object-cover shadow-[0_0_20px_rgba(34,211,238,.25)]"
              />

              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Crecimiento</h3>
                  <span className="rounded-full bg-cyan-400 px-3 py-1 text-xs font-bold text-slate-950">
                    Recomendado
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-200">
                  Para operaciones con mayor volumen y automatizaciones activas.
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Mayor personalización de atención y flujos
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Reglas para ordenar procesos operativos
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Ciclo de 30 días · Sin periodo de prueba gratuito</li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Incluye 2 números de WhatsApp
                  </li>
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block w-full rounded-xl bg-gradient-to-r from-cyan-400 to-sky-400 py-3 text-center text-sm font-bold text-slate-950 transition hover:brightness-110"
              >
                Solicitar Crecimiento
              </Link>
            </div>

            <div className="relative flex flex-col justify-between overflow-visible rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/80 to-[#081120]/95 p-7 pt-9 backdrop-blur-xl">
              <BorderTopper src={CARD_OTTERS.plan3} side="right" />
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-white">Profesional</h3>
                  <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                    Multi-canal
                  </span>
                </div>
                <p className="mt-3 text-sm text-slate-300">Mayor capacidad de conexión y control operativo avanzado.</p>
                <ul className="mt-6 space-y-3 text-sm text-slate-200">
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Máxima personalización y organización de procesos
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Supervisión y derivación ampliada</li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Ciclo de 30 días · Sin periodo de prueba gratuito
                  </li>
                  <li className="flex items-center gap-2.5">
                    <Check size={16} className="text-cyan-300" /> Incluye 3 números de WhatsApp
                  </li>
                </ul>
              </div>
              <Link
                href="/login"
                className="mt-8 block w-full rounded-xl border border-white/20 bg-white/5 py-3 text-center text-sm font-bold text-white transition hover:border-cyan-300/40"
              >
                Consultar Profesional
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="soporte" className="py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-300">Preguntas frecuentes</p>
          <h2 className="mt-2 text-3xl font-bold text-white sm:text-4xl">Transparencia sobre planes y operación</h2>
          <div className="mt-8 space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="overflow-hidden rounded-2xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/80 to-[#081120]/95 backdrop-blur-xl"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-white"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      size={16}
                      className={`shrink-0 text-cyan-300 transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-white/10 px-5 py-4 text-sm leading-relaxed text-slate-300">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contacto" className="border-t border-white/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 rounded-3xl border border-cyan-300/20 bg-gradient-to-b from-[#0e1b30]/85 to-[#081120]/95 p-8 backdrop-blur-xl lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">¿Listo para desplegar o cambiar de plan?</h2>
              <p className="mt-2 text-sm text-slate-300">Escríbenos a <strong className="text-cyan-200">MowBotOfficial@gmail.com</strong>. La disponibilidad y el ajuste de periodo se confirmarán antes de realizar cualquier cambio.</p>
            </div>
            <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-400/15 px-5 py-3 text-sm font-bold text-cyan-100 transition hover:bg-cyan-400/25"
              >
                <Copy size={16} /> Copiar correo
              </button>
              <a
                href="mailto:MowBotOfficial@gmail.com"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-cyan-200"
              >
                <Mail size={16} /> Contactar soporte
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-xs text-slate-400">
        MowBot Business OS · Soporte: MowBotOfficial@gmail.com
      </footer>

      {/* Mowy flotante: solo escritorio */}
      <div className="pointer-events-none fixed bottom-5 left-5 z-30 hidden items-center gap-2 rounded-full border border-cyan-300/30 bg-[#071525]/90 px-3 py-1.5 backdrop-blur-xl sm:flex">
        <MowyBadge src="/referencias/mowy-note.jpg" className="h-7 w-7 rounded-full" />
        <span className="text-[11px] font-semibold text-cyan-100">Mowy · 24/7</span>
      </div>
    </main>
  );
}