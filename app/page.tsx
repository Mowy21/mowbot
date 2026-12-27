"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bot, ChartNoAxesCombined, Check,
  ChevronDown, CircleHelp, Cloud, Crown, Headphones, House, Mail, Menu,
  MessageCircle, Rocket, ShieldCheck, Sparkles, Store, Workflow, X, Zap,
  Settings, Play, Send, TrendingUp
} from "lucide-react";

const features = [
  { icon: MessageCircle, title: "Conversaciones", text: "Atiende y organiza a tus clientes." },
  { icon: ChartNoAxesCombined, title: "Gestión de negocios", text: "Controla tu operación desde un solo lugar." },
  { icon: BookOpen, title: "Base de conocimiento", text: "Tu asistente aprende de tu negocio." },
  { icon: Settings, title: "Automatizaciones", text: "Crea reglas y flujos personalizados." },
  { icon: ShieldCheck, title: "Seguridad", text: "Tu información, bajo tu control." },
];

const steps = [
  { icon: Store, title: "Registra tu negocio", text: "Crea tu cuenta y configura tu espacio de trabajo." },
  { icon: BookOpen, title: "Añade tu información", text: "Carga tus productos, políticas y personaliza tus respuestas." },
  { icon: Rocket, title: "Empieza a crecer", text: "Activa tu asistente y lleva tu negocio al siguiente nivel." },
];

const faqs = [
  { q: "¿Qué es MowBot?", a: "MowBot es una plataforma de gestión y automatización para negocios. Reúne conversaciones, asistentes con IA, información comercial y herramientas de operación en un mismo espacio." },
  { q: "¿Cómo funciona la prueba gratuita?", a: "Los 7 días de prueba gratuita corresponden únicamente al plan Inicial. Se ofrecen una sola vez por cuenta, durante el primer registro. Los planes Crecimiento y Profesional no incluyen periodo de prueba." },
  { q: "¿Qué cambia entre los planes?", a: "La diferencia también está en la capacidad de conexión: Inicial incluye 1 número de WhatsApp, Crecimiento incluye 2 y Profesional incluye 3. Cada nivel suma posibilidades para personalizar la atención y ordenar procesos a medida que tu negocio crece." },
  { q: "¿Puedo seguir usando WhatsApp Business?", a: "La coexistencia con la aplicación WhatsApp Business es una prioridad. Depende de que el número, la cuenta y el proceso de incorporación cumplan los requisitos de Meta y del proveedor." },
  { q: "¿MowBot garantiza que la IA responderá todo?", a: "No. La IA ayuda a responder según la información que configures. Es importante revisar las respuestas, mantener actualizada la base de conocimiento y derivar a una persona cuando sea necesario." },
  { q: "¿Las automatizaciones vienen activadas?", a: "No necesariamente. Puedes configurar y validar tus flujos antes de activarlos. Tú mantienes el control sobre cuándo ponerlos en funcionamiento." },
  { q: "¿Cómo puedo solicitar ayuda?", a: "Escríbenos a MowBotOfficial@gmail.com. Añadiremos un canal de WhatsApp de soporte cuando esté disponible." },
  { q: "¿Puedo cambiar de plan?", a: "Puedes escribirnos para consultar las opciones de ampliación o cambio de plan. La disponibilidad y el ajuste de periodo se confirmarán antes de realizar cualquier cambio." }
];

function Brand() {
  return <img src="/mowbot-logo.svg" alt="MowBot Business OS" className="h-11 w-auto sm:h-[3.25rem]" />;
}


export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <main className="min-h-screen overflow-hidden bg-[#020b19] text-white selection:bg-cyan-300/30">
      <div className="pointer-events-none fixed inset-0"><div className="absolute -left-40 top-40 h-[32rem] w-[32rem] rounded-full bg-cyan-500/10 blur-[130px]"/><div className="absolute right-[-12rem] top-[28rem] h-[36rem] w-[36rem] rounded-full bg-blue-600/10 blur-[140px]"/></div>
      <header className="sticky top-0 z-50 border-b border-cyan-300/15 bg-[#03101f]/90 shadow-[0_8px_35px_rgba(0,0,0,.22)] backdrop-blur-2xl">
        <div className="mx-auto flex h-[82px] max-w-[1500px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="MowBot inicio"><Brand/></Link>
          <nav className="hidden items-center gap-2 xl:flex">
            <a href="#inicio" className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-5 py-3 text-xs font-semibold text-cyan-200 shadow-[0_0_22px_rgba(0,210,255,.08)]"><House size={15}/> Inicio</a>
            <a href="#funciones" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Sparkles size={16}/> Características</a>
            <a href="#producto" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><MessageCircle size={16}/> Producto</a>
            <a href="#planes" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Crown size={17} className="text-cyan-300"/> Planes</a>
            <a href="#soporte" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><CircleHelp size={17}/> Soporte</a>
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Mail size={16}/> Contacto</a>
          </nav>
          <div className="hidden sm:block"><Link href="/login" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 px-7 py-3.5 text-xs font-extrabold text-[#03202b] shadow-[0_8px_30px_rgba(0,190,255,.2)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(0,190,255,.35)]">Iniciar sesión <ArrowRight size={16} className="transition group-hover:translate-x-1"/></Link></div>
          <button type="button" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?"Cerrar menú":"Abrir menú"} aria-expanded={menuOpen} aria-controls="menu-movil" className="rounded-xl border border-cyan-200/25 bg-[#0b2943] p-2.5 text-cyan-100 transition hover:border-cyan-200/50 xl:hidden">{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
        {menuOpen&&<nav id="menu-movil" className="grid gap-1 border-t border-cyan-200/15 bg-[#06172a] p-4 xl:hidden"><a onClick={()=>setMenuOpen(false)} href="#inicio" className="rounded-xl px-4 py-3 text-sm">Inicio</a><a onClick={()=>setMenuOpen(false)} href="#funciones" className="rounded-xl px-4 py-3 text-sm">Características</a><a onClick={()=>setMenuOpen(false)} href="#producto" className="rounded-xl px-4 py-3 text-sm">Producto</a><a onClick={()=>setMenuOpen(false)} href="#planes" className="rounded-xl px-4 py-3 text-sm">Planes</a><a onClick={()=>setMenuOpen(false)} href="#soporte" className="rounded-xl px-4 py-3 text-sm">Soporte</a><a onClick={()=>setMenuOpen(false)} href="#contacto" className="rounded-xl px-4 py-3 text-sm">Contacto</a><Link href="/login" className="mt-2 rounded-full bg-cyan-400 px-4 py-3 text-center text-sm font-bold text-slate-950">Iniciar sesión</Link></nav>}
      </header>

      <section id="inicio" className=" relative z-10 mx-auto grid min-h-[650px] max-w-[1500px] items-center gap-4 px-5 py-10 sm:px-8 lg:min-h-[720px] lg:grid-cols-1 lg:gap-8 lg:px-12 lg:py-12">
        <div className="relative z-20 mx-auto w-full max-w-4xl py-6 text-center lg:mx-auto lg:py-10 lg:text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400/15 to-blue-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-100 shadow-[0_0_24px_rgba(0,210,255,.1)]"><Zap size={16} className="fill-cyan-300 text-cyan-300"/> Tu negocio, más inteligente que nunca</div>
          <h1 className="mt-7 overflow-visible text-[clamp(3.7rem,7.6vw,7rem)] font-black italic leading-[1.08] tracking-[-.06em]"><span className="inline-block pr-2 text-white">Mow</span><span className="inline-block bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 bg-clip-text pb-2 pr-5 text-transparent">Bot</span></h1>
          <h2 className="mt-5 text-[clamp(1.65rem,3.4vw,3.1rem)] font-extrabold leading-tight tracking-[-.045em]">Automatiza. Conecta. <span className="text-cyan-300">Crece.</span></h2>
          <p className="mt-6 mx-auto max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 lg:mx-0">La plataforma todo en uno para llevar tu negocio al siguiente nivel. Gestiona tus conversaciones, organiza tu operación y ofrece una atención excepcional con ayuda de IA.</p>
          <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row lg:justify-center">
            <Link href="/login" className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-cyan-400 via-cyan-300 to-blue-400 px-7 py-4 text-sm font-extrabold text-[#03202b] shadow-[0_12px_35px_rgba(0,190,255,.22)] transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(0,190,255,.35)]"><Rocket size={18} className="fill-current"/> Comenzar ahora <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link>
            <a href="#como-funciona" className="inline-flex items-center justify-center gap-3 rounded-full border border-cyan-300/50 bg-cyan-300/[.04] px-7 py-4 text-sm font-bold text-cyan-50 transition hover:bg-cyan-300/10"><Play size={17} className="fill-cyan-300 text-cyan-300"/> Ver cómo funciona</a>
          </div>
          <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-[11px] text-slate-400 lg:justify-center"><span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-cyan-300"/> Seguro y confiable</span><span className="inline-flex items-center gap-2"><Zap size={15} className="text-cyan-300"/> Fácil de usar</span><span className="inline-flex items-center gap-2"><Cloud size={15} className="text-cyan-300"/> En la nube</span></div>
        </div>

        <div className="relative mx-auto grid min-h-[520px] w-full max-w-[1500px] grid-cols-1 items-center gap-5 py-6 sm:min-h-[680px] sm:gap-4 lg:min-h-[1160px] lg:grid-cols-[.68fr_2.64fr_.68fr] lg:gap-5 lg:py-0 xl:min-h-[1280px]">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[70%] w-[70%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/[.10] blur-[90px]"/>
          <div className="relative z-20 order-2 flex flex-col gap-3 sm:flex-row lg:order-1 lg:flex-col lg:justify-center">
            <article className="group relative flex min-h-[112px] flex-1 items-center gap-4 overflow-hidden rounded-[22px] border border-cyan-200/25 bg-gradient-to-br from-[#123858]/95 via-[#0b2742]/95 to-[#071a30]/95 p-4 shadow-[0_18px_45px_rgba(0,0,0,.38)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-cyan-200/55 hover:shadow-[0_20px_55px_rgba(0,190,255,.13)] lg:rotate-[-2deg]">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-cyan-300/10 blur-2xl"/>
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-200/25 bg-gradient-to-br from-cyan-300/25 to-blue-500/20 text-cyan-200 shadow-[inset_0_1px_0_rgba(255,255,255,.15)]"><MessageCircle size={23}/></div>
              <div className="relative min-w-0"><p className="text-[13px] font-extrabold text-white sm:text-sm">Atención organizada</p><p className="mt-1 text-[11px] leading-5 text-slate-300">Respuestas oportunas para cada cliente.</p><span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold text-cyan-300"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/> Configurable para tu negocio</span></div>
            </article>
            <article className="group relative flex min-h-[112px] flex-1 items-center gap-4 overflow-hidden rounded-[22px] border border-blue-300/25 bg-gradient-to-br from-[#142f58]/95 via-[#0b2442]/95 to-[#07182e]/95 p-4 shadow-[0_18px_45px_rgba(0,0,0,.38)] backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-blue-200/55 hover:shadow-[0_20px_55px_rgba(40,120,255,.15)] lg:rotate-[2deg]">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/10 blur-2xl"/>
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-blue-200/25 bg-gradient-to-br from-blue-300/25 to-cyan-500/20 text-blue-200 shadow-[inset_0_1px_0_rgba(255,255,255,.15)]"><ChartNoAxesCombined size={23}/></div>
              <div className="relative min-w-0"><p className="text-[13px] font-extrabold text-white sm:text-sm">Flujos inteligentes</p><p className="mt-1 text-[11px] leading-5 text-slate-300">Procesos conectados y menos tareas repetitivas.</p><span className="mt-2 inline-flex items-center gap-1.5 text-[10px] font-bold text-blue-200"><Zap size={11}/> Activa tus flujos cuando estés listo</span></div>
            </article>
          </div>

          <div className="relative z-10 order-1 flex min-h-[560px] flex-col items-center justify-center sm:min-h-[710px] lg:order-2 lg:min-h-[1160px] xl:min-h-[1280px]">
            <div className="absolute left-1/2 top-1/2 h-[82%] w-[88%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/15 shadow-[0_0_75px_rgba(34,211,238,.12),inset_0_0_55px_rgba(34,211,238,.05)]"/>
            <div className="absolute left-1/2 top-1/2 h-[68%] w-[74%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-cyan-300/15 via-blue-500/10 to-transparent blur-2xl"/>
            <div className="absolute left-[8%] top-[15%] grid h-9 w-9 place-items-center rounded-xl border border-cyan-200/30 bg-[#0b2944]/90 text-cyan-200 shadow-[0_8px_25px_rgba(0,0,0,.3)]"><Sparkles size={17}/></div>
            <div className="absolute bottom-[17%] right-[7%] grid h-10 w-10 place-items-center rounded-xl border border-blue-200/30 bg-[#10294a]/90 text-blue-200 shadow-[0_8px_25px_rgba(0,0,0,.3)]"><ShieldCheck size={18}/></div>
            <div aria-label="Identificación de Mowy" className="pointer-events-none absolute left-1/2 top-[3%] lg:top-[7%] z-30 flex -translate-x-1/2 flex-col items-center">
              <span className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-100/80 to-cyan-400/70 shadow-[0_0_12px_rgba(34,211,238,.35)]"/>
              <div className="relative flex min-w-[154px] items-center justify-center gap-2 rounded-xl border border-cyan-100/55 bg-gradient-to-b from-[#1b4665] via-[#0d2b48] to-[#071a30] px-4 py-2 shadow-[0_10px_28px_rgba(0,0,0,.45),0_0_24px_rgba(34,211,238,.22)] ring-1 ring-white/10">
                <span className="absolute left-2 top-1.5 h-1.5 w-1.5 rounded-full border border-cyan-100/60"/>
                <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full border border-cyan-100/60"/>
                <span className="text-lg font-black italic leading-none tracking-wide text-white drop-shadow-[0_2px_8px_rgba(34,211,238,.45)]">Mowy</span>
                <span className="h-5 w-px bg-cyan-200/35"/>
                <span className="text-[7px] font-extrabold uppercase leading-[1.35] tracking-[.13em] text-cyan-100">Tu aliado<br/>digital</span>
              </div>
            </div>
            <img src="/referencias/MowBot%20(1)-removebg.png" alt="Mascota oficial de MowBot" className="relative z-10 h-[700px] w-auto max-w-full scale-[1.28] object-contain drop-shadow-[0_34px_55px_rgba(0,0,0,.62)] sm:h-[880px] sm:scale-[1.34] lg:h-[1160px] lg:scale-[1.44] xl:h-[1280px] xl:scale-[1.5]"/>
          </div>

          <div className="relative z-20 order-3 flex items-center justify-center lg:justify-end">
            <div className="relative w-[min(100%,290px)] rounded-[38px] border-[5px] border-[#31536c] bg-gradient-to-br from-[#172e43] via-[#081726] to-[#030b16] p-[7px] shadow-[0_28px_70px_rgba(0,0,0,.58),0_0_38px_rgba(34,211,238,.13)] transition duration-300 hover:-translate-y-1 lg:rotate-[2deg]">
              <div className="relative overflow-hidden rounded-[29px] border border-white/10 bg-[#071827]">
                <div className="absolute left-1/2 top-0 z-20 h-[17px] w-[94px] -translate-x-1/2 rounded-b-2xl bg-[#020812]"/>
                <div className="flex items-center justify-between border-b border-white/10 bg-gradient-to-r from-[#123552] to-[#102846] px-4 pb-3 pt-7">
                  <div className="flex items-center gap-2.5"><div className="grid h-9 w-9 place-items-center rounded-full border border-cyan-200/30 bg-cyan-300/15 text-cyan-200"><Bot size={19}/></div><div><p className="text-[12px] font-extrabold text-white">MowBot</p><p className="mt-0.5 flex items-center gap-1 text-[9px] text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/> Asistente en línea</p></div></div>
                  <span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-2 py-1 text-[8px] font-bold text-cyan-100">DEMO</span>
                </div>
                <div className="space-y-3 bg-[radial-gradient(ellipse_at_top,rgba(21,92,130,.24),transparent_65%)] px-3 py-4">
                  <p className="text-center text-[9px] font-medium text-slate-500">HOY · CONVERSACIÓN NUEVA</p>
                  <div className="max-w-[95%] rounded-2xl rounded-tl-md border border-cyan-200/15 bg-[#123451] px-3 py-2.5 shadow-lg"><p className="text-[10px] leading-[1.65] text-slate-100">¡Hola! Bienvenido(a) 😊 ¿En qué podemos ayudarte hoy?</p><p className="mt-1 text-right text-[8px] text-slate-400">10:42</p></div>
                  <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md border border-blue-300/20 bg-gradient-to-br from-[#174d70] to-[#153b61] px-3 py-2.5 shadow-lg"><p className="text-[10px] leading-[1.65] text-white">Quiero conocer sus servicios.</p><p className="mt-1 text-right text-[8px] text-blue-100/60">10:43</p></div>
                  <div className="max-w-[96%] rounded-2xl rounded-tl-md border border-cyan-200/15 bg-[#123451] px-3 py-2.5 shadow-lg"><p className="text-[10px] leading-[1.65] text-slate-100">¡Claro! Centraliza tus chats, automatiza tareas y mantén el control de tu negocio.</p><p className="mt-1 text-right text-[8px] text-slate-400">10:43</p></div>
                  <div className="flex items-center justify-between rounded-full border border-white/10 bg-[#0b2032] px-3 py-2.5"><span className="text-[9px] text-slate-500">Escribe un mensaje...</span><span className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-cyan-300 to-blue-400 text-[#062238]"><Send size={13}/></span></div>
                </div>
                <div className="flex items-center justify-center gap-4 border-t border-white/10 bg-[#0b1d2d] px-4 py-2.5 text-slate-500"><MessageCircle size={13}/><span className="h-1 w-1 rounded-full bg-slate-600"/><span className="text-[8px] font-semibold tracking-[.15em]">MOWBOT BUSINESS OS</span><span className="h-1 w-1 rounded-full bg-slate-600"/><ShieldCheck size={13}/></div>
              </div>
              <div className="pointer-events-none absolute -bottom-5 left-[18%] right-[18%] h-8 rounded-full bg-cyan-400/25 blur-xl"/>
            </div>
          </div>
        </div>
      </section>

      <section id="funciones" className=" relative z-20 mx-auto max-w-[1500px] rounded-[28px] border border-cyan-200/15 bg-gradient-to-br from-[#0b2943] via-[#081d33] to-[#061426] px-4 py-7 shadow-[0_22px_65px_rgba(0,0,0,.28)] sm:px-8 sm:py-9 lg:px-12">
        <div className="grid overflow-hidden rounded-[24px] border border-cyan-300/25 bg-gradient-to-r from-[#06223a]/95 via-[#0b1c35]/95 to-[#061b32]/95 shadow-[0_15px_55px_rgba(0,0,0,.35)] sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f,i)=>{const Icon=f.icon;return <article key={f.title} className="group relative flex items-center gap-4 border-b border-cyan-100/10 odd:bg-[#102d49] even:bg-[#0a2037] px-5 py-5 transition hover:bg-[#174363] sm:px-6 lg:border-b-0 lg:border-r lg:border-cyan-100/15 lg:py-6 lg:last:border-r-0"><Icon size={34} className={i===4?"shrink-0 text-cyan-300":"shrink-0 text-cyan-300"}/><div><h3 className="text-xs font-bold text-white sm:text-sm">{f.title}</h3><p className="mt-1.5 text-[10px] leading-4 text-slate-400 sm:text-[11px]">{f.text}</p></div>{i!==4&&<span className="absolute bottom-4 right-0 hidden h-14 w-px bg-cyan-100/25 lg:block"/>}</article>})}
        </div>
      </section>

      <section aria-label="Vista ilustrativa de MowBot" className="relative z-10 mx-auto mt-10 max-w-[1500px] px-4 sm:px-8 lg:px-12">
        <div className="relative overflow-hidden rounded-[30px] border border-cyan-200/20 bg-gradient-to-br from-[#0b2b48] via-[#081b31] to-[#061426] p-5 shadow-[0_24px_70px_rgba(0,0,0,.32)] sm:p-8 lg:p-10">
          <div aria-hidden="true" className="pointer-events-none absolute -left-20 bottom-[-9rem] h-80 w-80 rounded-full bg-blue-500/15 blur-[90px]"/>
          <div className="relative grid items-center gap-8 lg:grid-cols-[.72fr_1.28fr]">
            <div><p className="inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-300/[.08] px-3 py-2 text-[10px] font-black tracking-[.16em] text-cyan-200"><Sparkles size={13}/> TU NEGOCIO, EN UNA SOLA VISTA</p><h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Menos tareas dispersas. <span className="text-cyan-300">Más claridad para avanzar.</span></h2><p className="mt-4 text-sm leading-7 text-slate-300">Imagina tus conversaciones, la información de tu negocio y las herramientas de atención conectadas en un mismo espacio.</p><p className="mt-4 text-[10px] font-semibold tracking-wide text-slate-500">VISTA ILUSTRATIVA · LA DISPONIBILIDAD DEPENDE DE LA CONFIGURACIÓN</p></div>
            <div className="relative rounded-[25px] border border-cyan-100/20 bg-[#061426]/90 p-3 shadow-[0_20px_60px_rgba(0,0,0,.35)] sm:p-5">
              <div className="flex items-center justify-between border-b border-white/10 px-2 pb-3"><div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-xl bg-cyan-300/15 text-cyan-200"><Bot size={17}/></span><div><p className="text-xs font-extrabold text-white">Espacio de trabajo</p><p className="text-[9px] text-slate-500">MowBot Business OS</p></div></div><span className="rounded-full border border-cyan-200/20 bg-cyan-300/10 px-2.5 py-1 text-[9px] font-bold text-cyan-100">DEMO VISUAL</span></div>
              <div className="grid gap-3 pt-3 sm:grid-cols-[.82fr_1.18fr]">
                <div className="space-y-2"><div className="rounded-2xl border border-cyan-100/15 bg-gradient-to-br from-[#123553] to-[#0b2037] p-3"><div className="flex items-center justify-between"><span className="text-[9px] font-bold text-slate-300">Conversaciones</span><MessageCircle size={14} className="text-cyan-300"/></div><p className="mt-3 text-2xl font-black text-white">Atención</p><p className="mt-1 text-[9px] text-slate-400">Todo más organizado</p><div className="mt-3 flex gap-1"><span className="h-1.5 w-1/2 rounded-full bg-cyan-300"/><span className="h-1.5 w-1/3 rounded-full bg-blue-400/60"/><span className="h-1.5 flex-1 rounded-full bg-white/10"/></div></div><div className="rounded-2xl border border-blue-100/15 bg-[#0d2440] p-3"><div className="flex items-center gap-2"><BookOpen size={14} className="text-blue-200"/><span className="text-[10px] font-bold text-white">Conocimiento del negocio</span></div><p className="mt-2 text-[9px] leading-4 text-slate-400">Productos, respuestas y políticas reunidas.</p></div></div>
                <div className="rounded-2xl border border-cyan-100/15 bg-gradient-to-br from-[#102b47] to-[#091a2e] p-3 sm:p-4"><div className="flex items-center justify-between"><p className="text-[10px] font-bold text-white">Asistente de atención</p><span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_12px_rgba(34,211,238,.8)]"/></div><div className="mt-4 space-y-3"><div className="max-w-[88%] rounded-2xl rounded-tl-sm bg-[#1a4260] p-3 text-[9px] leading-4 text-slate-100">¡Hola! Cuéntame qué necesitas y te ayudo con la información del negocio.</div><div className="ml-auto max-w-[78%] rounded-2xl rounded-tr-sm bg-gradient-to-r from-cyan-300 to-blue-400 p-3 text-[9px] leading-4 text-[#062238]">Quisiera conocer sus productos.</div><div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-cyan-200/15 bg-[#10283f] p-3 text-[9px] leading-4 text-slate-200">¡Claro! Puedo orientarte según el catálogo y los datos que se hayan configurado.</div></div><div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-[#061426] px-3 py-2"><span className="text-[9px] text-slate-500">Escribe un mensaje…</span><Send size={13} className="text-cyan-300"/></div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="producto" className=" relative z-10 mx-auto mt-10 max-w-[1500px] rounded-[30px] border border-blue-200/15 bg-gradient-to-br from-[#0b2944] via-[#081d34] to-[#061426] px-5 pb-12 pt-12 shadow-[0_22px_65px_rgba(0,0,0,.28)] sm:px-8 sm:pt-14 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[.85fr_1.15fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/[.07] px-3 py-2 text-[10px] font-bold tracking-[.18em] text-cyan-200"><Sparkles size={14}/> ASÍ SE VE MOWBOT</p>
            <h2 className="mt-5 max-w-xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">Cada conversación, con el <span className="text-cyan-300">contexto de tu negocio.</span></h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">Conecta tu canal, organiza la información de tus productos y prepara un asistente que trabaje con tus indicaciones. Tu equipo conserva el control y puede intervenir cuando sea necesario.</p>
            <div className="mt-7 space-y-4">
              {[
                ["Canales bajo tu control","Prepara la conexión de WhatsApp Business y revisa su estado desde un solo espacio."],
                ["Respuestas con contexto","Usa la información de tu negocio para configurar un asistente más consistente."],
                ["Atención organizada","Consulta las conversaciones y mantén visible el historial para tu equipo."]
              ].map(([title,description],i)=><div key={title} className="flex items-start gap-3"><span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg border border-cyan-300/20 bg-cyan-300/[.08] text-xs font-black text-cyan-200">{i+1}</span><div><h3 className="text-sm font-bold text-white">{title}</h3><p className="mt-1 text-xs leading-5 text-slate-400">{description}</p></div></div>)}
            </div>
            <Link href="/login" className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 px-6 py-3.5 text-xs font-extrabold text-[#03202b] shadow-[0_10px_30px_rgba(0,190,255,.18)] transition hover:-translate-y-0.5">Explorar MowBot <ArrowRight size={15}/></Link>
          </div>

          <div className="relative mx-auto w-full max-w-[680px]">
            <div className="pointer-events-none absolute -inset-8 rounded-[40px] bg-cyan-400/[.08] blur-3xl"/>
            <div className="relative overflow-hidden rounded-[28px] border border-cyan-200/20 bg-[#071525] shadow-[0_28px_90px_rgba(0,0,0,.48)]">
              <div className="flex items-center justify-between border-b border-white/[.08] bg-[#0b1e32] px-5 py-4">
                <div className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-cyan-200"><Bot size={19}/></div><div><p className="text-xs font-extrabold text-white">MowBot <span className="font-normal text-slate-500">/ Centro de atención</span></p><p className="mt-1 text-[9px] text-slate-500">Vista conceptual del espacio de trabajo</p></div></div>
                <span className="rounded-full border border-cyan-300/20 bg-cyan-300/[.07] px-3 py-1.5 text-[9px] font-semibold text-cyan-200">INTERFAZ ILUSTRATIVA</span>
              </div>
              <div className="grid min-h-[390px] md:grid-cols-[150px_1fr]">
                <aside className="hidden border-r border-white/[.07] bg-[#091a2b] p-3 md:block">
                  <p className="px-2 py-2 text-[8px] font-bold tracking-[.18em] text-slate-600">ESPACIO</p>
                  {[[MessageCircle,"Conversaciones"],[Bot,"Asistente"],[BookOpen,"Conocimiento"],[Settings,"Canales"]].map(([Icon,label],i)=>{const ItemIcon=Icon as typeof MessageCircle;return <div key={label as string} className={`mb-1 flex items-center gap-2 rounded-lg px-2 py-2.5 text-[9px] ${i===0?"border border-cyan-300/15 bg-cyan-300/[.08] text-cyan-100":"text-slate-500"}`}><ItemIcon size={13}/>{label as string}</div>})}
                  <div className="mt-7 rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-[8px] font-bold text-slate-500">ESTADO DEL ESPACIO</p><div className="mt-3 flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-amber-300"/><span className="text-[9px] text-slate-400">Canal por configurar</span></div></div>
                </aside>
                <div className="min-w-0 p-4 sm:p-5">
                  <div className="flex items-center justify-between"><div><p className="text-[9px] font-bold tracking-[.16em] text-cyan-300">BANDEJA DE ATENCIÓN</p><h3 className="mt-1 text-base font-extrabold text-white">Conversaciones</h3></div><span className="rounded-lg border border-white/10 px-2.5 py-1.5 text-[9px] text-slate-400">Ejemplo de vista</span></div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-[.85fr_1.15fr]">
                    <div className="space-y-2">
                      <div className="rounded-xl border border-cyan-300/20 bg-cyan-300/[.07] p-3"><div className="flex items-center justify-between"><span className="text-[10px] font-bold text-white">Consulta de producto</span><span className="h-1.5 w-1.5 rounded-full bg-cyan-300"/></div><p className="mt-1 text-[9px] text-slate-400">Cliente de ejemplo · hace 2 min</p><p className="mt-2 text-[9px] leading-4 text-slate-300">Hola, quisiera conocer más detalles...</p></div>
                      <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-[10px] font-semibold text-slate-300">Consulta de envío</p><p className="mt-1 text-[9px] text-slate-500">Cliente de ejemplo · hace 18 min</p><p className="mt-2 text-[9px] text-slate-500">¿Realizan entregas a provincia?</p></div>
                      <div className="rounded-xl border border-white/[.07] bg-white/[.025] p-3"><p className="text-[10px] font-semibold text-slate-300">Atención pendiente</p><p className="mt-1 text-[9px] text-slate-500">Cliente de ejemplo · hoy</p></div>
                    </div>
                    <div className="flex min-h-[245px] flex-col rounded-xl border border-white/[.08] bg-[#0a1b2d] p-3">
                      <div className="flex items-center gap-2 border-b border-white/[.07] pb-3"><div className="grid h-7 w-7 place-items-center rounded-full bg-blue-400/15 text-[10px] font-bold text-blue-200">CL</div><div><p className="text-[10px] font-bold text-white">Cliente de ejemplo</p><p className="text-[8px] text-slate-500">Conversación ilustrativa</p></div></div>
                      <div className="mt-3 max-w-[90%] self-start rounded-xl rounded-tl-sm border border-white/[.07] bg-white/[.05] px-3 py-2 text-[9px] leading-4 text-slate-300">¡Hola! ¿Me pueden contar cómo funciona el servicio?</div>
                      <div className="mt-2 max-w-[90%] self-end rounded-xl rounded-tr-sm border border-cyan-300/15 bg-cyan-300/[.09] px-3 py-2 text-[9px] leading-4 text-cyan-50">¡Claro! Podemos orientarte. ¿Qué necesitas gestionar en tu negocio?</div>
                      <div className="mt-auto flex items-center justify-between rounded-lg border border-white/[.08] bg-black/20 px-3 py-2"><span className="text-[8px] text-slate-600">Escribe una respuesta...</span><Send size={12} className="text-cyan-300"/></div>
                    </div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2"><div className="rounded-lg border border-white/[.07] bg-white/[.025] p-2"><p className="text-[8px] text-slate-500">Contexto</p><p className="mt-1 text-[9px] font-bold text-slate-200">Negocio</p></div><div className="rounded-lg border border-white/[.07] bg-white/[.025] p-2"><p className="text-[8px] text-slate-500">Asistente</p><p className="mt-1 text-[9px] font-bold text-slate-200">Configurable</p></div><div className="rounded-lg border border-white/[.07] bg-white/[.025] p-2"><p className="text-[8px] text-slate-500">Equipo</p><p className="mt-1 text-[9px] font-bold text-slate-200">En control</p></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="como-funciona" className=" relative z-10 mx-auto mt-10 max-w-[1500px] rounded-[30px] border border-blue-200/15 bg-gradient-to-br from-[#102b4b] via-[#0a1d36] to-[#07172b] px-4 py-8 shadow-[0_22px_65px_rgba(0,0,0,.28)] sm:px-8 lg:px-12">
        <div className="grid items-center gap-6 rounded-[24px] border border-cyan-300/20 bg-gradient-to-br from-[#0a1c35] via-[#0b1d37] to-[#07162a] p-6 shadow-[0_20px_60px_rgba(0,0,0,.28)] sm:p-8 lg:grid-cols-[.85fr_2.15fr] lg:gap-8">
          <div><span className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200">¿Cómo funciona?</span><h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">En <span className="text-cyan-300">3 simples pasos</span></h2><p className="mt-3 text-sm leading-6 text-slate-300">Configura, personaliza y deja que MowBot te ayude con el resto.</p><div className="mt-5 h-1 w-40 rotate-[-5deg] rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 shadow-[0_0_15px_rgba(0,190,255,.5)]"/></div>
          <div className="grid gap-4 md:grid-cols-3">{steps.map((step,i)=>{const Icon=step.icon;return <article key={step.title} className="group relative rounded-[22px] border border-cyan-200/20 bg-gradient-to-br from-[#142e4d] to-[#0a1a30] px-5 py-6 text-center shadow-[0_10px_30px_rgba(0,0,0,.2)] transition duration-300 hover:-translate-y-1 hover:border-cyan-200/50"><span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-cyan-400 to-cyan-400 text-sm font-black text-[#06202a] shadow-[0_0_18px_rgba(20,210,220,.25)]">{i+1}</span><span className="mowbot-float absolute right-4 top-3 text-xl opacity-80 transition duration-300 group-hover:scale-125">{i===0?"👋":i===1?"🧩":"🚀"}</span><Icon size={32} className="mx-auto text-cyan-300"/><h3 className="mt-4 text-sm font-bold">{step.title}</h3><p className="mt-2 text-[11px] leading-5 text-slate-400">{step.text}</p></article>})}</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12"><div className="grid gap-8 rounded-[26px] border border-cyan-300/15 bg-[#07182b]/80 p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-extrabold tracking-[.2em] text-cyan-300">MOWBOT BUSINESS OS</p><h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Mucho más que respuestas automáticas.</h2><p className="mt-4 text-sm leading-7 text-slate-400">Un espacio de trabajo para centralizar la información de tu negocio, atender a tus clientes y construir procesos conectados. Tú mantienes el control de tus canales y de cuándo activar cada automatización.</p></div><div className="grid gap-3 sm:grid-cols-2">{[{icon:Bot,title:"Asistentes con contexto",text:"Respuestas basadas en la información real de tu negocio."},{icon:Workflow,title:"Flujos configurables",text:"Automatiza tareas repetitivas con reglas claras."},{icon:Headphones,title:"Atención coordinada",text:"La intervención humana sigue siendo parte del proceso."},{icon:ShieldCheck,title:"Conexiones verificadas",text:"Los canales se habilitan al validar permisos y compatibilidad."}].map(x=>{const Icon=x.icon;return <div key={x.title} className="group relative overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-white/[.055] to-white/[.02] p-5 transition hover:-translate-y-1 hover:border-cyan-200/30"><span className="mowbot-float absolute right-4 top-3 text-2xl opacity-60 transition group-hover:scale-110">{x.title==="Asistentes con contexto"?"💡":x.title==="Flujos configurables"?"🧩":x.title==="Atención coordinada"?"🤝":"🔐"}</span><Icon size={22} className="text-cyan-300"/><h3 className="mt-3 text-sm font-bold">{x.title}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{x.text}</p></div>})}</div></div></section>

      <section id="planes" className=" relative z-10 mx-auto mt-10 max-w-[1500px] overflow-hidden rounded-[30px] border border-cyan-200/20 bg-gradient-to-br from-[#0d2b49] via-[#081d34] to-[#041326] px-5 py-12 shadow-[0_22px_65px_rgba(0,0,0,.3)] sm:px-8 sm:py-16 lg:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 top-[-8rem] h-80 w-80 rounded-full bg-cyan-400/10 blur-[90px]"/>
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold tracking-[.2em] text-cyan-300">PRECIOS PENSADOS PARA CRECER CONTIGO</p>
          <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Empieza pequeño. <span className="text-cyan-300">Crece a tu ritmo.</span></h2>
          <p className="mt-4 text-sm leading-7 text-slate-300 sm:text-base">Empieza con una conexión y amplía tu espacio de atención cuando lo necesites. Cada plan acompaña una etapa distinta de tu negocio, sin obligarte a pagar desde el inicio por una estructura que todavía no necesitas.</p>
          <p className="mt-5 text-xs leading-6 text-slate-400">La prueba gratuita está incluida exclusivamente en el plan Inicial y se activa una sola vez por cuenta.</p>
        </div>
        <div className="relative mt-10 grid gap-5 lg:grid-cols-3">
          {[
            {name:"Inicial",price:"30",tag:"El impulso para comenzar",description:"Tu punto de partida para atender con orden desde el primer día. Ideal si estás construyendo tu presencia digital, quieres dejar atrás los chats desordenados y comenzar a trabajar con un asistente que conozca tu negocio.",icon:Rocket,accent:"border-cyan-200/25 from-[#123957] to-[#081b30]",connection:"1 número de WhatsApp",connectionNote:"Una línea para comenzar con lo esencial",items:["Asistente con IA configurado con la información de tu negocio","Bandeja para mantener tus conversaciones a la vista","Base de conocimiento para productos, servicios y preguntas frecuentes","Herramientas esenciales para ordenar tu atención"],featured:false},
            {name:"Crecimiento",price:"55",tag:"Más alcance, más organización",description:"Cuando tu negocio empieza a moverse en más de un frente, necesitas mantener el control sin complicarte. Atiende desde dos números, personaliza mejor la experiencia y construye un proceso de atención más consistente.",icon:TrendingUp,accent:"border-blue-200/35 from-[#173b61] to-[#091b32]",connection:"2 números de WhatsApp",connectionNote:"Centraliza dos líneas en tu operación",items:["Todo lo necesario para gestionar tu atención desde Inicial","Dos conexiones para separar áreas, marcas o puntos de contacto","Mayor personalización del asistente y sus criterios de respuesta","Reglas y automatizaciones para dar continuidad a las consultas","Más orden para que cada conversación siga el camino correcto"],featured:true},
            {name:"Profesional",price:"85",tag:"Control para una operación más completa",description:"Para negocios que ya tienen varios canales de atención y quieren una operación mejor coordinada. Reúne hasta tres números, trabaja procesos más elaborados y adapta el asistente a una dinámica comercial con más movimiento.",icon:Crown,accent:"border-indigo-200/30 from-[#1b3158] to-[#09172d]",connection:"3 números de WhatsApp",connectionNote:"Más puntos de contacto, una visión organizada",items:["Todo lo incluido en Crecimiento, con mayor capacidad de conexión","Tres conexiones para coordinar distintas áreas o unidades de negocio","Personalización más profunda de instrucciones y criterios del asistente","Flujos de atención más elaborados para procesos con varias etapas","Más herramientas para mantener organizada una operación en expansión"],featured:false}
          ].map((plan)=>{
            const Icon=plan.icon;
            return <article key={plan.name} className={`group relative flex flex-col overflow-hidden rounded-[26px] border bg-gradient-to-br p-6 shadow-[0_18px_45px_rgba(0,0,0,.24)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,190,255,.12)] ${plan.accent} ${plan.featured?"ring-1 ring-cyan-300/30 lg:scale-[1.025]":""}`}>
              <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-cyan-300/10 blur-2xl transition group-hover:bg-cyan-300/20"/>
              {plan.featured&&<span className="absolute right-4 top-4 rounded-full border border-cyan-200/30 bg-cyan-300/15 px-3 py-1 text-[9px] font-black uppercase tracking-wider text-cyan-100">Equilibrado</span>}
              <div className="relative flex items-center gap-3"><span className="grid h-12 w-12 place-items-center rounded-2xl border border-cyan-200/25 bg-cyan-300/10 text-cyan-200"><Icon size={23}/></span><div><p className="text-xl font-extrabold">{plan.name}</p><p className="mt-0.5 text-[10px] font-bold uppercase tracking-[.12em] text-cyan-200">{plan.tag}</p></div></div>
              <div className="relative mt-4 flex flex-wrap items-center gap-2"><span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[.04] px-3 py-1.5 text-[9px] font-bold text-cyan-100"><span className="mowbot-float">{plan.name==="Inicial"?"🌱":plan.name==="Crecimiento"?"✨":"🚀"}</span>{plan.name==="Inicial"?"El primer paso":plan.name==="Crecimiento"?"Tu negocio toma ritmo":"Tu operación se expande"}</span>{plan.name==="Inicial"&&<span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200/25 bg-emerald-300/10 px-3 py-1.5 text-[9px] font-extrabold text-emerald-100"><Sparkles size={12}/> 7 DÍAS GRATIS</span>}</div>
              <p className="relative mt-5 min-h-[112px] text-xs leading-6 text-slate-300">{plan.description}</p>
              <div className="relative mt-5 flex items-end gap-2"><span className="pb-1 text-sm font-bold text-cyan-200">S/</span><span className="text-5xl font-black tracking-tight">{plan.price}</span><span className="pb-1 text-xs text-slate-400">/ 30 días</span></div>
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-cyan-200/20 bg-gradient-to-r from-[#041629]/80 to-[#0c2b47]/80 p-4"><div className="flex items-center gap-2 text-cyan-100"><MessageCircle size={17}/><span className="text-sm font-extrabold">{plan.connection}</span></div><p className="mt-1 pl-6 text-[10px] text-slate-400">{plan.connectionNote}</p></div>
              <ul className="relative mt-5 flex-1 space-y-3">{plan.items.map(item=><li key={item} className="flex items-start gap-2 text-xs leading-5 text-slate-200"><Check size={15} className="mt-0.5 shrink-0 text-cyan-300"/>{item}</li>)}</ul>
              <Link href="/login" className={plan.featured?"relative mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-300 to-blue-400 px-5 py-3.5 text-xs font-extrabold text-[#03202b] transition hover:-translate-y-0.5":"relative mt-7 inline-flex items-center justify-center gap-2 rounded-full border border-cyan-200/35 bg-cyan-300/[.08] px-5 py-3.5 text-xs font-extrabold text-cyan-100 transition hover:bg-cyan-300/[.15]"}>Crear mi cuenta <ArrowRight size={15}/></Link>
            </article>
          })}
        </div>
        <div className="relative mx-auto mt-8 flex max-w-4xl flex-col items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#06172a]/75 p-5 text-center sm:flex-row sm:text-left">
          <div className="flex items-center gap-3"><span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-cyan-200/20 bg-cyan-300/10 text-2xl">🧩</span><div><p className="text-sm font-bold text-white">¿Tu negocio necesita más conexiones?</p><p className="mt-1 text-xs leading-5 text-slate-400">Comienza con la capacidad que usarás hoy. Si tu operación crece, podrás consultar opciones para ampliarla sin pagar desde el inicio por números que aún no necesitas.</p></div></div>
          <a href="mailto:MowBotOfficial@gmail.com?subject=Consulta%20sobre%20conexiones%20MowBot" className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-cyan-200 hover:text-white">Consultar ampliación <ArrowUpRight size={14}/></a>
        </div>
        <p className="relative mx-auto mt-5 max-w-4xl text-center text-[10px] leading-5 text-slate-400">El plan Inicial incluye 7 días de prueba gratuita, una sola vez por cuenta y durante el primer registro. Los planes Crecimiento y Profesional no incluyen prueba gratuita. Los precios son por 30 días. La conexión de WhatsApp está sujeta a los requisitos de Meta y del proveedor; cualquier cargo externo se informará antes de activar el servicio.</p>
      </section>

      <section id="soporte" className=" relative z-10 mt-10 border-y border-cyan-200/15 bg-gradient-to-br from-[#0b2943] via-[#071c32] to-[#041222]"><div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:px-12"><div><p className="text-xs font-bold tracking-[.2em] text-cyan-300">SOPORTE Y TRANSPARENCIA</p><h2 className="mt-3 text-2xl font-black">Preguntas frecuentes</h2><p className="mt-3 text-sm leading-6 text-slate-400">Lo importante, claro desde el inicio.</p></div><div className="space-y-2">{faqs.map((faq,i)=><div key={faq.q} className="overflow-hidden rounded-xl border border-cyan-100/15 bg-[#0b2137] shadow-[0_8px_24px_rgba(0,0,0,.18)]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-slate-100"><span>{faq.q}</span><ChevronDown size={17} className={openFaq===i?"rotate-180 text-cyan-300 transition":"text-slate-500 transition"}/></button>{openFaq===i&&<p className="px-5 pb-5 text-xs leading-6 text-slate-300">{faq.a}</p>}</div>)}</div></div></section>

      <footer id="contacto" className=" relative z-10 overflow-hidden border-t border-cyan-300/15 bg-gradient-to-r from-[#06233a] via-[#082747] to-[#071d35]"><div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-10 sm:px-8 md:grid-cols-3 lg:px-12"><div><div className="flex items-center gap-3"><Crown size={23} className="text-cyan-300"/><p className="text-sm font-extrabold text-white">MowBot Business OS</p></div><p className="mt-3 max-w-sm text-xs leading-6 text-slate-400">Tecnología para organizar conversaciones, automatizar procesos y ayudar a los negocios a crecer.</p></div><div><h3 className="text-xs font-bold uppercase tracking-wider text-cyan-200">Explora</h3><div className="mt-3 flex flex-col gap-2 text-xs text-slate-400"><a href="#funciones" className="hover:text-white">Características</a><a href="#como-funciona" className="hover:text-white">Cómo funciona</a><a href="#planes" className="hover:text-white">Planes y precios</a><a href="#soporte" className="hover:text-white">Preguntas frecuentes</a></div></div><div><h3 className="text-xs font-bold uppercase tracking-wider text-cyan-200">Contacto y soporte</h3><a href="mailto:MowBotOfficial@gmail.com" className="mt-3 inline-flex items-center gap-2 text-xs text-slate-300 transition hover:text-cyan-200"><Mail size={15}/> MowBotOfficial@gmail.com</a><p className="mt-3 text-[11px] leading-5 text-slate-500">Atención por correo. Próximamente habilitaremos WhatsApp de soporte.</p><Link href="/login" className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-400 px-5 py-3 text-xs font-extrabold text-[#03202b] transition hover:-translate-y-0.5">Crear mi cuenta <ArrowRight size={15}/></Link></div></div><div className="border-t border-white/[.06] px-5 py-4 text-center text-[10px] text-slate-500">© {new Date().getFullYear()} MowBot Business OS. Todos los derechos reservados.</div></footer>
    </main>
  );
}
