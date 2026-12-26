"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Bot, Boxes, Check, ChevronDown, CircleHelp,
  Headphones, LayoutDashboard, Menu, MessageCircle, Network, Package,
  ShieldCheck, Sparkles, Workflow, X, Zap
} from "lucide-react";

const features = [
  { icon: MessageCircle, number: "01", title: "Conversaciones en un solo lugar", text: "Organiza la atención de tus clientes y conserva el contexto de cada conversación, sin perder de vista a tu equipo." },
  { icon: Bot, number: "02", title: "Asistentes con conocimiento de tu negocio", text: "Prepara asistentes que trabajen con tus políticas, catálogo, preguntas frecuentes e instrucciones." },
  { icon: Boxes, number: "03", title: "Información comercial centralizada", text: "Reúne los datos de tu negocio, productos y procesos para que la operación tenga una fuente de información clara." },
  { icon: Workflow, number: "04", title: "Procesos que trabajan contigo", text: "Diseña automatizaciones y reglas de atención para reducir tareas repetitivas y dar seguimiento con orden." },
];

const steps = [
  { n: "01", title: "Crea tu espacio", text: "Registra tu negocio y configura el entorno de trabajo." },
  { n: "02", title: "Organiza tu información", text: "Añade tus productos, políticas, preguntas frecuentes y reglas." },
  { n: "03", title: "Conecta tus canales", text: "Vincula los canales compatibles y define cómo atenderá tu equipo." },
  { n: "04", title: "Mejora cada día", text: "Revisa conversaciones, ajusta respuestas y amplía tus automatizaciones." },
];

const faqs = [
  { q: "¿MowBot es solo un chatbot?", a: "No. MowBot está pensado como un Business OS: combina atención al cliente, información comercial, asistentes y automatización en un espacio de trabajo." },
  { q: "¿Puedo seguir usando WhatsApp Business?", a: "La coexistencia es una prioridad del producto. Su disponibilidad depende de la elegibilidad del número, los requisitos de Meta y el proveedor de conexión." },
  { q: "¿El asistente responde automáticamente desde el primer día?", a: "No necesariamente. Primero se configura la información, se validan las respuestas y se conecta un canal compatible. La automatización debe activarse de forma controlada." },
  { q: "¿Necesito conocimientos técnicos?", a: "La experiencia está diseñada para que puedas configurar tu espacio desde el panel. Las integraciones avanzadas pueden requerir verificaciones del proveedor o de Meta." },
];

function Logo({ compact = false }: { compact?: boolean }) {
  return <img src="/mowbot-logo.svg" alt="MowBot Business OS" className={compact ? "h-10 w-auto" : "h-12 w-auto"} />;
}

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen overflow-hidden bg-[#060b14] text-slate-100">
      <div className="pointer-events-none fixed inset-0 -z-0 opacity-60" aria-hidden="true">
        <div className="absolute -left-40 top-40 h-[28rem] w-[28rem] rounded-full bg-teal-500/[.12] blur-[120px]" />
        <div className="absolute -right-40 top-[35rem] h-[32rem] w-[32rem] rounded-full bg-blue-600/[.12] blur-[130px]" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#060b14]/85 backdrop-blur-2xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="MowBot, inicio"><Logo /></Link>
          <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegación principal">
            <a href="#plataforma" className="text-xs text-slate-400 transition hover:text-white">La plataforma</a>
            <a href="#funciones" className="text-xs text-slate-400 transition hover:text-white">Funciones</a>
            <a href="#como-funciona" className="text-xs text-slate-400 transition hover:text-white">Cómo funciona</a>
            <a href="#preguntas" className="text-xs text-slate-400 transition hover:text-white">Preguntas</a>
          </nav>
          <div className="hidden items-center gap-3 sm:flex">
            <Link href="/login" className="rounded-xl px-4 py-2.5 text-xs font-semibold text-slate-300 transition hover:bg-white/[.06] hover:text-white">Iniciar sesión</Link>
            <Link href="/login" className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-300 to-cyan-400 px-4 py-2.5 text-xs font-bold text-[#04202a] shadow-[0_8px_28px_rgba(20,220,190,.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(20,220,190,.28)]">Crear mi espacio <ArrowUpRight size={15} /></Link>
          </div>
          <button className="rounded-lg border border-white/10 p-2 text-slate-300 sm:hidden" onClick={() => setMenuOpen(v => !v)} aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}>{menuOpen ? <X size={20}/> : <Menu size={20}/>}</button>
        </div>
        {menuOpen && <nav className="grid gap-1 border-t border-white/[.07] bg-[#09111d] px-5 py-4 sm:hidden"><a onClick={() => setMenuOpen(false)} href="#plataforma" className="rounded-lg px-3 py-3 text-sm text-slate-300">La plataforma</a><a onClick={() => setMenuOpen(false)} href="#funciones" className="rounded-lg px-3 py-3 text-sm text-slate-300">Funciones</a><a onClick={() => setMenuOpen(false)} href="#como-funciona" className="rounded-lg px-3 py-3 text-sm text-slate-300">Cómo funciona</a><Link href="/login" className="mt-2 rounded-lg bg-teal-300 px-3 py-3 text-center text-sm font-bold text-slate-950">Acceder a MowBot</Link></nav>}
      </header>

      <section className="relative z-10 mx-auto grid min-h-[680px] max-w-7xl items-center gap-12 px-5 pb-20 pt-16 sm:px-8 lg:grid-cols-[1.02fr_.98fr] lg:gap-8 lg:pb-24 lg:pt-20">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-teal-300/20 bg-teal-300/[.07] px-3.5 py-2 text-[10px] font-semibold tracking-[.14em] text-teal-100"><span className="h-1.5 w-1.5 rounded-full bg-teal-300 shadow-[0_0_12px_#2dd4bf]" /> BUSINESS OPERATIONS, REIMAGINED</div>
          <h1 className="mt-7 max-w-3xl text-[clamp(3.2rem,7vw,6.3rem)] font-semibold leading-[.98] tracking-[-.065em] text-white">Tu negocio.<br/><span className="bg-gradient-to-r from-teal-200 via-cyan-300 to-blue-400 bg-clip-text text-transparent">Más conectado.</span><br/>Más inteligente.</h1>
          <p className="mt-7 max-w-xl text-base leading-8 text-slate-400 sm:text-lg">MowBot es tu centro de operaciones digital: reúne conversaciones, conocimiento del negocio, asistentes y automatizaciones para ayudarte a atender mejor y trabajar con más orden.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href="/login" className="group inline-flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-teal-300 to-cyan-400 px-6 py-4 text-sm font-bold text-[#04202a] shadow-[0_12px_36px_rgba(20,220,190,.2)] transition hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(20,220,190,.3)]">Empieza con tu espacio <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link>
            <a href="#como-funciona" className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[.025] px-6 py-4 text-sm font-semibold text-slate-200 transition hover:border-teal-200/30 hover:bg-white/[.05]">Descubre cómo funciona <ChevronDown size={16}/></a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-slate-500"><span className="inline-flex items-center gap-2"><ShieldCheck size={14} className="text-teal-300"/> Espacios separados por negocio</span><span className="inline-flex items-center gap-2"><Workflow size={14} className="text-teal-300"/> Configuración progresiva</span><span className="inline-flex items-center gap-2"><Headphones size={14} className="text-teal-300"/> Atención con criterio humano</span></div>
        </div>

        <div className="relative mx-auto w-full max-w-[590px]">
          <div className="absolute inset-8 rounded-full bg-cyan-400/[.12] blur-[90px]" />
          <div className="absolute -inset-3 rounded-[34px] border border-teal-300/[.08] rotate-[-5deg]" />
          <div className="relative overflow-hidden rounded-[28px] border border-white/[.12] bg-gradient-to-br from-[#14293a] via-[#0b1726] to-[#101b32] p-4 shadow-[0_35px_100px_rgba(0,0,0,.55)] sm:p-6">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-4"><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-teal-300 to-blue-500 text-[#03121b]"><LayoutDashboard size={18}/></span><div><p className="text-xs font-semibold text-white">Tu centro de operaciones</p><p className="mt-1 text-[9px] text-slate-500">Una vista para todo tu negocio</p></div></div><span className="rounded-full border border-teal-300/20 bg-teal-300/[.07] px-2.5 py-1 text-[9px] text-teal-200">MOWBOT OS</span></div>
            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl border border-white/[.08] bg-white/[.035] p-4"><MessageCircle size={18} className="text-teal-300"/><p className="mt-4 text-xs font-semibold">Conversaciones</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Atención organizada por canal</p></div>
              <div className="rounded-2xl border border-white/[.08] bg-white/[.035] p-4"><Bot size={18} className="text-cyan-300"/><p className="mt-4 text-xs font-semibold">Asistentes IA</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Respuestas basadas en tu negocio</p></div>
              <div className="rounded-2xl border border-white/[.08] bg-white/[.035] p-4"><Package size={18} className="text-blue-300"/><p className="mt-4 text-xs font-semibold">Información comercial</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Productos, políticas y procesos</p></div>
              <div className="rounded-2xl border border-white/[.08] bg-white/[.035] p-4"><Workflow size={18} className="text-emerald-300"/><p className="mt-4 text-xs font-semibold">Automatizaciones</p><p className="mt-1 text-[10px] leading-4 text-slate-500">Flujos para tareas repetitivas</p></div>
            </div>
            <div className="mt-4 rounded-2xl border border-teal-300/15 bg-gradient-to-r from-teal-300/[.10] to-blue-400/[.06] p-4"><div className="flex items-center justify-between"><div className="flex items-center gap-2 text-xs font-semibold"><Sparkles size={15} className="text-teal-200"/> Todo conectado con contexto</div><span className="text-[9px] text-teal-200/70">DISEÑADO PARA CRECER</span></div><div className="mt-4 flex items-center gap-2">{["Canales","Conocimiento","Asistente","Equipo"].map((x,i)=><div key={x} className="flex min-w-0 flex-1 flex-col items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full border border-teal-200/20 bg-[#0b2431] text-[10px] font-bold text-teal-100">{i+1}</span><span className="text-[8px] text-slate-400 sm:text-[9px]">{x}</span></div>)}</div></div>
            <div className="mt-4 flex items-center justify-between rounded-xl border border-white/[.07] bg-black/20 px-4 py-3"><div className="flex items-center gap-2 text-[10px] text-slate-400"><span className="h-2 w-2 rounded-full bg-emerald-300"/> Configura a tu ritmo</div><span className="text-[9px] tracking-wider text-slate-600">BUSINESS OS</span></div>
          </div>
          <div className="absolute -bottom-6 -left-5 hidden items-center gap-3 rounded-2xl border border-white/10 bg-[#101e2b]/95 px-4 py-3 shadow-2xl sm:flex"><span className="grid h-9 w-9 place-items-center rounded-xl bg-teal-300/10 text-teal-200"><Zap size={17}/></span><div><p className="text-[10px] font-semibold">Automatiza con criterio</p><p className="mt-1 text-[9px] text-slate-500">Tú mantienes el control</p></div></div>
        </div>
      </section>

      <section id="plataforma" className="relative z-10 border-y border-white/[.07] bg-white/[.018]">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 sm:px-8 lg:grid-cols-[.75fr_1.25fr] lg:gap-20 lg:py-24">
          <div><p className="text-[10px] font-bold tracking-[.22em] text-teal-300">QUÉ ES MOWBOT</p><h2 className="mt-4 text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">No es una herramienta aislada. Es el sistema que conecta tu operación.</h2></div>
          <div className="space-y-5 text-sm leading-7 text-slate-400"><p>MowBot nace para resolver un problema común: la información del negocio está repartida entre chats, documentos, hojas de cálculo y distintas herramientas. Eso hace más difícil responder con consistencia, dar seguimiento y entender qué está pasando.</p><p>Por eso estamos construyendo un <strong className="font-semibold text-slate-100">Business OS modular</strong>: un espacio desde el que cada negocio puede organizar su información, gestionar conversaciones, preparar asistentes y conectar automatizaciones a medida que las necesita.</p><p>La idea es simple: menos herramientas desconectadas, más contexto compartido y procesos más claros. El negocio conserva el control de sus canales y de cuándo habilita cada automatización.</p></div>
        </div>
      </section>

      <section id="funciones" className="relative z-10 mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="max-w-2xl"><p className="text-[10px] font-bold tracking-[.22em] text-teal-300">UNA PLATAFORMA MODULAR</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">Todo empieza por tener el contexto correcto.</h2><p className="mt-5 text-sm leading-7 text-slate-400">Las herramientas trabajan mejor cuando comparten información. Estas son las piezas que estamos reuniendo en MowBot.</p></div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {features.map(item=>{const Icon=item.icon;return <article key={item.number} className="group rounded-2xl border border-white/[.08] bg-gradient-to-br from-white/[.045] to-white/[.015] p-6 transition duration-300 hover:-translate-y-1 hover:border-teal-200/25 hover:shadow-[0_20px_60px_rgba(0,0,0,.25)] sm:p-8"><div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-teal-300/15 bg-teal-300/[.08] text-teal-200 transition group-hover:scale-105"><Icon size={21}/></span><span className="font-mono text-xs text-slate-600">{item.number}</span></div><h3 className="mt-7 text-lg font-semibold text-white">{item.title}</h3><p className="mt-3 max-w-lg text-sm leading-7 text-slate-400">{item.text}</p></article>})}
        </div>
      </section>

      <section id="como-funciona" className="relative z-10 border-y border-white/[.07] bg-gradient-to-b from-[#0c1724] to-[#09111c] py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8"><div className="mx-auto max-w-2xl text-center"><p className="text-[10px] font-bold tracking-[.22em] text-teal-300">CÓMO FUNCIONA</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-5xl">De tu negocio a un sistema conectado.</h2><p className="mt-5 text-sm leading-7 text-slate-400">Un proceso progresivo: primero ordenamos la base, después conectamos y automatizamos.</p></div>
          <div className="mt-14 grid gap-4 md:grid-cols-2 xl:grid-cols-4">{steps.map((step,i)=><article key={step.n} className="relative rounded-2xl border border-white/[.08] bg-[#0b1420] p-6"><span className="font-mono text-sm text-teal-300">{step.n}</span><div className="mt-8 h-px w-full bg-gradient-to-r from-teal-300/60 to-transparent"/><h3 className="mt-6 text-base font-semibold">{step.title}</h3><p className="mt-3 text-xs leading-6 text-slate-400">{step.text}</p>{i<3&&<ArrowRight className="absolute -right-3 top-1/2 z-10 hidden text-teal-300/60 xl:block" size={18}/>}</article>)}</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.9fr_1.1fr] lg:py-24">
        <div><p className="text-[10px] font-bold tracking-[.22em] text-teal-300">TRANSPARENCIA Y CONTROL</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">La automatización debe ser útil, no una caja negra.</h2><p className="mt-5 text-sm leading-7 text-slate-400">MowBot se está desarrollando por etapas. Las conexiones externas se habilitan después de validar permisos, compatibilidad y funcionamiento. No damos por conectado un canal ni por activa una automatización antes de probarla.</p></div>
        <div className="grid gap-3 sm:grid-cols-2">{[{icon:ShieldCheck,title:"Control de acceso",text:"Cada espacio pertenece a su negocio y aplica permisos según el rol."},{icon:Network,title:"Conexiones verificadas",text:"Los canales dependen de la autorización y compatibilidad del proveedor."},{icon:Sparkles,title:"Respuestas con contexto",text:"El asistente debe basarse en la información que el negocio proporciona."},{icon:Headphones,title:"Personas al mando",text:"La atención humana sigue siendo parte esencial de la operación."}].map(x=>{const Icon=x.icon;return <div key={x.title} className="rounded-2xl border border-white/[.08] bg-white/[.025] p-5"><Icon size={19} className="text-teal-200"/><h3 className="mt-4 text-sm font-semibold">{x.title}</h3><p className="mt-2 text-xs leading-6 text-slate-400">{x.text}</p></div>})}</div>
      </section>

      <section id="preguntas" className="relative z-10 border-t border-white/[.07] bg-white/[.018]">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:py-24"><div><p className="text-[10px] font-bold tracking-[.22em] text-teal-300">PREGUNTAS FRECUENTES</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Lo importante, claro desde el inicio.</h2><p className="mt-5 text-sm leading-7 text-slate-400">Queremos que sepas qué estás configurando y qué depende de servicios externos.</p></div>
          <div className="space-y-2">{faqs.map((faq,i)=><div key={faq.q} className="overflow-hidden rounded-xl border border-white/[.08] bg-[#0b1420]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-medium text-slate-100"><span>{faq.q}</span><ChevronDown size={17} className={openFaq===i?"rotate-180 text-teal-200 transition":"text-slate-500 transition"}/></button>{openFaq===i&&<p className="px-5 pb-5 text-xs leading-6 text-slate-400">{faq.a}</p>}</div>)}</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20"><div className="relative overflow-hidden rounded-[28px] border border-teal-200/20 bg-gradient-to-br from-[#0d3038] via-[#102536] to-[#101d35] p-8 sm:p-12"><div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-teal-300/10 blur-3xl"/><div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center"><div className="max-w-2xl"><p className="text-[10px] font-bold tracking-[.2em] text-teal-200">EL SIGUIENTE PASO</p><h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Empieza construyendo una operación más ordenada.</h2><p className="mt-4 text-sm leading-7 text-slate-300/75">Crea tu espacio, conoce el panel y prepara la información de tu negocio.</p></div><Link href="/login" className="group inline-flex shrink-0 items-center gap-3 rounded-xl bg-teal-300 px-6 py-4 text-sm font-bold text-[#05202a] transition hover:-translate-y-1 hover:bg-teal-200">Entrar a MowBot <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link></div></div></section>

      <footer className="relative z-10 border-t border-white/[.07]"><div className="mx-auto flex max-w-7xl flex-col gap-6 px-5 py-8 sm:px-8 md:flex-row md:items-center md:justify-between"><Link href="/"><Logo compact/></Link><p className="text-[10px] text-slate-600">© {new Date().getFullYear()} MowBot Business OS. Tecnología para operaciones más conectadas.</p><Link href="/login" className="inline-flex items-center gap-2 text-xs text-slate-400 transition hover:text-teal-200">Acceder a mi espacio <ArrowUpRight size={14}/></Link></div></footer>
    </main>
  );
}
