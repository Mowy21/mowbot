"use client";

import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, BookOpen, Bot, ChartNoAxesCombined, Check,
  ChevronDown, CircleHelp, Cloud, Crown, Headphones, House, Mail, Menu,
  MessageCircle, Rocket, ShieldCheck, Sparkles, Store, Workflow, X, Zap,
  Settings, Play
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
  { q: "¿MowBot es solo un chatbot?", a: "No. MowBot es un Business OS que reúne conversaciones, información comercial, asistentes y automatizaciones en un mismo espacio." },
  { q: "¿Puedo seguir usando WhatsApp Business?", a: "La coexistencia es una prioridad de MowBot. Su disponibilidad depende de la elegibilidad del número, los requisitos de Meta y el proveedor de conexión." },
  { q: "¿Las automatizaciones vienen activadas?", a: "No por defecto. Primero configuras tu información, validas el comportamiento y conectas un canal compatible. Tú decides cuándo activar cada flujo." },
];

function Brand() {
  return <img src="/mowbot-logo.svg" alt="MowBot Business OS" className="h-11 w-auto sm:h-[3.25rem]" />;
}

function RobotArtwork() {
  return (
    <div className="relative mx-auto h-[440px] w-full max-w-[650px] sm:h-[510px]" aria-label="Ilustración de MowBot, tu asistente digital">
      <div className="absolute left-1/2 top-[46%] h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-[85px]" />
      <div className="absolute left-[8%] top-[16%] h-24 w-56 -rotate-[8deg] rounded-3xl border border-cyan-300/40 bg-[#07304a]/90 p-4 shadow-[0_0_35px_rgba(0,210,255,.13)] backdrop-blur-xl sm:left-[4%]"><div className="flex items-center gap-3"><ChartNoAxesCombined className="text-teal-300" size={30}/><div><p className="text-xs font-bold text-white">Automatización</p><p className="text-xs text-cyan-100">inteligente</p></div></div></div>
      <div className="absolute left-[5%] top-[40%] z-20 flex h-[70px] w-52 -rotate-[4deg] items-center gap-3 rounded-3xl border border-cyan-300/40 bg-[#07304a]/95 px-4 shadow-[0_0_30px_rgba(0,210,255,.12)] backdrop-blur-xl"><MessageCircle className="text-cyan-300" size={28}/><span className="text-xs font-bold text-white">Atención 24/7</span></div>
      <div className="absolute left-[8%] top-[59%] z-20 flex h-[66px] w-48 rotate-[2deg] items-center gap-3 rounded-3xl border border-cyan-300/40 bg-[#07304a]/95 px-4 shadow-[0_0_30px_rgba(0,210,255,.12)] backdrop-blur-xl"><Zap className="text-teal-300" size={28}/><span className="text-xs font-bold text-white">Más oportunidades</span></div>
      <div className="absolute bottom-[5%] left-[10%] h-28 w-[80%] rounded-[50%] border-[5px] border-cyan-300/80 shadow-[0_0_22px_#00d9ff,0_0_55px_rgba(0,220,255,.5)] [transform:rotate(-12deg)]" />
      <div className="absolute bottom-[11%] left-[4%] h-24 w-[88%] rounded-[50%] border-[4px] border-teal-300/80 shadow-[0_0_24px_rgba(83,255,89,.65)] [transform:rotate(-12deg)]" />
      <div className="absolute right-[1%] top-[12%] h-[350px] w-[170px] rotate-[8deg] rounded-[30px] border-[5px] border-slate-500 bg-[#07111e] p-2 shadow-[0_25px_65px_rgba(0,0,0,.7)] sm:right-[3%] sm:w-[190px]">
        <div className="relative h-full overflow-hidden rounded-[22px] bg-gradient-to-b from-[#0d2940] to-[#061321] px-3 pt-10">
          <div className="absolute left-1/2 top-2 h-4 w-16 -translate-x-1/2 rounded-full bg-black"/>
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-[#20c96b] text-white shadow-[0_0_24px_rgba(32,201,107,.35)]"><MessageCircle size={34} fill="white" stroke="#20c96b"/></div>
          <div className="mt-5 rounded-2xl rounded-tl-sm bg-slate-100 p-3 text-[11px] leading-5 text-slate-900 shadow-lg">¡Hola! 👋<br/>¿Cómo podemos ayudarte hoy?</div>
          <div className="mt-3 flex w-fit gap-1 rounded-xl bg-slate-700/80 px-3 py-3"><i className="h-1.5 w-1.5 rounded-full bg-cyan-300"/><i className="h-1.5 w-1.5 rounded-full bg-cyan-300"/><i className="h-1.5 w-1.5 rounded-full bg-cyan-300"/></div>
          <div className="absolute bottom-4 left-3 right-3 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-2 text-center text-[9px] text-cyan-100">MowBot conectado</div>
        </div>
      </div>
      <div className="absolute left-[28%] top-[22%] z-30 h-[270px] w-[250px] sm:left-[30%] sm:top-[19%] sm:h-[315px] sm:w-[290px]">
        <div className="absolute left-1/2 top-0 h-9 w-2 -translate-x-1/2 rounded-full bg-gradient-to-t from-cyan-300 to-slate-100 shadow-[0_0_15px_#00d9ff]"/>
        <div className="absolute left-[18%] top-[-5px] h-3 w-3 rounded-full bg-teal-300 shadow-[0_0_15px_#9cff45]"/>
        <div className="absolute right-[18%] top-[-5px] h-3 w-3 rounded-full bg-teal-300 shadow-[0_0_15px_#9cff45]"/>
        <div className="absolute left-1/2 top-7 h-[145px] w-[220px] -translate-x-1/2 rounded-[48%_48%_42%_42%] border-[5px] border-slate-300 bg-gradient-to-br from-white via-[#b8e9ff] to-[#3a83b7] shadow-[0_20px_40px_rgba(0,0,0,.5),0_0_35px_rgba(0,200,255,.25)] sm:h-[165px] sm:w-[250px]">
          <div className="absolute inset-[13px] rounded-[48%] border border-cyan-100/50 bg-gradient-to-br from-[#102b4c] via-[#031326] to-black shadow-[inset_0_0_25px_rgba(0,200,255,.4)]"/>
          <div className="absolute left-[23%] top-[43%] h-5 w-8 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_#00cfff] sm:h-6 sm:w-9"/>
          <div className="absolute right-[23%] top-[43%] h-5 w-8 rounded-full bg-cyan-300 shadow-[0_0_18px_5px_#00cfff] sm:h-6 sm:w-9"/>
          <div className="absolute bottom-[20%] left-1/2 h-4 w-10 -translate-x-1/2 rounded-b-full border-b-[5px] border-cyan-300 shadow-[0_5px_12px_#00cfff]"/>
        </div>
        <div className="absolute left-[-1%] top-[54px] h-14 w-7 rounded-full border-[4px] border-cyan-300 bg-teal-300/70 shadow-[0_0_18px_#00d9ff]"/>
        <div className="absolute right-[-1%] top-[54px] h-14 w-7 rounded-full border-[4px] border-cyan-300 bg-teal-300/70 shadow-[0_0_18px_#00d9ff]"/>
        <div className="absolute left-1/2 top-[145px] h-[155px] w-[190px] -translate-x-1/2 rounded-[45%_45%_30%_30%] border-[5px] border-slate-300 bg-gradient-to-br from-white via-[#9bdcff] to-[#246b9f] shadow-[0_25px_45px_rgba(0,0,0,.5)] sm:top-[165px] sm:h-[175px] sm:w-[220px]">
          <div className="absolute left-1/2 top-[27%] grid h-[82px] w-[82px] -translate-x-1/2 place-items-center rounded-[28px] border-4 border-slate-500 bg-[#06182c] shadow-[inset_0_0_18px_rgba(0,210,255,.35)] sm:h-[94px] sm:w-[94px]"><img src="/mowbot-icon.svg" alt="Símbolo oficial de MowBot" className="h-14 w-14 rounded-2xl object-contain drop-shadow-[0_0_16px_rgba(20,210,220,.55)]" /></div>
        </div>
        <div className="absolute bottom-[8px] left-[-3%] h-[95px] w-[42px] rotate-[25deg] rounded-full border-4 border-slate-300 bg-gradient-to-b from-white to-[#4b9bce] shadow-xl"/>
        <div className="absolute bottom-[8px] right-[-3%] h-[95px] w-[42px] -rotate-[25deg] rounded-full border-4 border-slate-300 bg-gradient-to-b from-white to-[#4b9bce] shadow-xl"/>
      </div>
      <div className="absolute right-[2%] top-[4%] text-cyan-300 drop-shadow-[0_0_18px_#00d9ff]"><ArrowUpRight size={66}/></div>
      <div className="absolute bottom-[2%] left-[28%] rounded-full border border-cyan-200/20 bg-[#06243a]/90 px-4 py-2 text-[10px] font-semibold tracking-wider text-cyan-100 shadow-xl backdrop-blur">TU NEGOCIO, SIEMPRE EN MOVIMIENTO</div>
    </div>
  );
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
          <nav className="hidden items-center gap-2 lg:flex">
            <a href="#inicio" className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-300/10 px-5 py-3 text-xs font-semibold text-cyan-200 shadow-[0_0_22px_rgba(0,210,255,.08)]"><House size={15}/> Inicio</a>
            <a href="#funciones" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Sparkles size={16}/> Características</a>
            <a href="#planes" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Crown size={17} className="text-cyan-300"/> Planes</a>
            <a href="#soporte" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><CircleHelp size={17}/> Soporte</a>
            <a href="#contacto" className="inline-flex items-center gap-2 rounded-full px-5 py-3 text-xs text-slate-300 transition hover:bg-white/[.06] hover:text-white"><Mail size={16}/> Contacto</a>
          </nav>
          <div className="hidden sm:block"><Link href="/login" className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400 px-7 py-3.5 text-xs font-extrabold text-[#03202b] shadow-[0_8px_30px_rgba(25,230,180,.2)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_38px_rgba(25,230,180,.35)]">Iniciar sesión <ArrowRight size={16} className="transition group-hover:translate-x-1"/></Link></div>
          <button onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?"Cerrar menú":"Abrir menú"} className="rounded-xl border border-white/10 p-2.5 text-slate-200 sm:hidden">{menuOpen?<X size={20}/>:<Menu size={20}/>}</button>
        </div>
        {menuOpen&&<nav className="grid gap-1 border-t border-white/10 bg-[#06172a] p-4 lg:hidden"><a onClick={()=>setMenuOpen(false)} href="#inicio" className="rounded-xl px-4 py-3 text-sm">Inicio</a><a onClick={()=>setMenuOpen(false)} href="#funciones" className="rounded-xl px-4 py-3 text-sm">Características</a><a onClick={()=>setMenuOpen(false)} href="#planes" className="rounded-xl px-4 py-3 text-sm">Planes</a><a onClick={()=>setMenuOpen(false)} href="#soporte" className="rounded-xl px-4 py-3 text-sm">Soporte</a><Link href="/login" className="mt-2 rounded-full bg-teal-300 px-4 py-3 text-center text-sm font-bold text-slate-950">Iniciar sesión</Link></nav>}
      </header>

      <section id="inicio" className="relative z-10 mx-auto grid min-h-[570px] max-w-[1500px] items-center gap-2 px-5 pb-8 pt-12 sm:px-8 lg:grid-cols-[.92fr_1.08fr] lg:px-12 lg:pt-8">
        <div className="relative z-30 py-8 lg:py-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-cyan-300/40 bg-gradient-to-r from-cyan-400/15 to-blue-500/10 px-4 py-2.5 text-xs font-semibold text-cyan-100 shadow-[0_0_24px_rgba(0,210,255,.1)]"><Zap size={16} className="fill-cyan-300 text-cyan-300"/> Tu negocio, más inteligente que nunca</div>
          <h1 className="mt-7 overflow-visible text-[clamp(3.7rem,7.6vw,7rem)] font-black italic leading-[1.08] tracking-[-.06em]"><span className="inline-block pr-2 text-white">Mow</span><span className="inline-block bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400 bg-clip-text pb-2 pr-5 text-transparent">Bot</span></h1>
          <h2 className="mt-5 text-[clamp(1.65rem,3.4vw,3.1rem)] font-extrabold leading-tight tracking-[-.045em]">Automatiza. Conecta. <span className="text-teal-300">Crece.</span></h2>
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8">La plataforma todo en uno para llevar tu negocio al siguiente nivel. Gestiona tus conversaciones, organiza tu operación y ofrece una atención excepcional con ayuda de IA.</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <Link href="/login" className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400 px-7 py-4 text-sm font-extrabold text-[#03202b] shadow-[0_12px_35px_rgba(24,230,170,.22)] transition hover:-translate-y-1 hover:shadow-[0_18px_42px_rgba(24,230,170,.35)]"><Rocket size={18} className="fill-current"/> Comenzar ahora <ArrowRight size={17} className="transition group-hover:translate-x-1"/></Link>
            <a href="#como-funciona" className="inline-flex items-center justify-center gap-3 rounded-full border border-cyan-300/50 bg-cyan-300/[.04] px-7 py-4 text-sm font-bold text-cyan-50 transition hover:bg-cyan-300/10"><Play size={17} className="fill-cyan-300 text-cyan-300"/> Ver cómo funciona</a>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-[11px] text-slate-400"><span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-teal-300"/> Seguro y confiable</span><span className="inline-flex items-center gap-2"><Zap size={15} className="text-cyan-300"/> Fácil de usar</span><span className="inline-flex items-center gap-2"><Cloud size={15} className="text-cyan-300"/> En la nube</span></div>
        </div>
        <div className="relative z-10 -mx-4 sm:mx-0"><RobotArtwork/></div>
      </section>

      <section id="funciones" className="scroll-mt-24 relative z-20 mx-auto max-w-[1500px] px-4 sm:px-8 lg:px-12">
        <div className="grid overflow-hidden rounded-[24px] border border-cyan-300/25 bg-gradient-to-r from-[#06223a]/95 via-[#0b1c35]/95 to-[#061b32]/95 shadow-[0_15px_55px_rgba(0,0,0,.35)] sm:grid-cols-2 lg:grid-cols-5">
          {features.map((f,i)=>{const Icon=f.icon;return <article key={f.title} className="group relative flex items-center gap-4 px-5 py-5 transition hover:bg-cyan-300/[.06] sm:px-6 lg:py-6"><Icon size={34} className={i===4?"shrink-0 text-teal-300":"shrink-0 text-cyan-300"}/><div><h3 className="text-xs font-bold text-white sm:text-sm">{f.title}</h3><p className="mt-1.5 text-[10px] leading-4 text-slate-400 sm:text-[11px]">{f.text}</p></div>{i!==4&&<span className="absolute bottom-4 right-0 hidden h-14 w-px bg-cyan-100/25 lg:block"/>}</article>})}
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 relative z-10 mx-auto mt-4 max-w-[1500px] px-4 pb-10 sm:px-8 lg:px-12">
        <div className="grid items-center gap-6 rounded-[24px] border border-cyan-300/20 bg-gradient-to-br from-[#0a1c35] via-[#0b1d37] to-[#07162a] p-6 shadow-[0_20px_60px_rgba(0,0,0,.28)] sm:p-8 lg:grid-cols-[.85fr_2.15fr] lg:gap-8">
          <div><span className="inline-flex rounded-full border border-cyan-300/40 bg-cyan-300/10 px-4 py-2 text-xs font-bold text-cyan-200">¿Cómo funciona?</span><h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl">En <span className="text-teal-300">3 simples pasos</span></h2><p className="mt-3 text-sm leading-6 text-slate-300">Configura, personaliza y deja que MowBot te ayude con el resto.</p><div className="mt-5 h-1 w-40 rotate-[-5deg] rounded-full bg-gradient-to-r from-teal-300 to-blue-400 shadow-[0_0_15px_rgba(80,255,130,.5)]"/></div>
          <div className="grid gap-4 md:grid-cols-3">{steps.map((step,i)=>{const Icon=step.icon;return <article key={step.title} className="relative rounded-[22px] border border-cyan-200/20 bg-gradient-to-br from-[#142e4d] to-[#0a1a30] px-5 py-6 text-center shadow-[0_10px_30px_rgba(0,0,0,.2)] transition duration-300 hover:-translate-y-1 hover:border-cyan-200/50"><span className="absolute left-3 top-3 grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-teal-300 to-cyan-400 text-sm font-black text-[#06202a] shadow-[0_0_18px_rgba(20,210,220,.25)]">{i+1}</span><Icon size={32} className="mx-auto text-cyan-300"/><h3 className="mt-4 text-sm font-bold">{step.title}</h3><p className="mt-2 text-[11px] leading-5 text-slate-400">{step.text}</p></article>})}</div>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-[1500px] px-5 py-14 sm:px-8 lg:px-12"><div className="grid gap-8 rounded-[26px] border border-cyan-300/15 bg-[#07182b]/80 p-7 sm:p-10 lg:grid-cols-[.8fr_1.2fr]"><div><p className="text-xs font-extrabold tracking-[.2em] text-cyan-300">MOWBOT BUSINESS OS</p><h2 className="mt-4 text-3xl font-black leading-tight sm:text-4xl">Mucho más que respuestas automáticas.</h2><p className="mt-4 text-sm leading-7 text-slate-400">Un espacio de trabajo para centralizar la información de tu negocio, atender a tus clientes y construir procesos conectados. Tú mantienes el control de tus canales y de cuándo activar cada automatización.</p></div><div className="grid gap-3 sm:grid-cols-2">{[{icon:Bot,title:"Asistentes con contexto",text:"Respuestas basadas en la información real de tu negocio."},{icon:Workflow,title:"Flujos configurables",text:"Automatiza tareas repetitivas con reglas claras."},{icon:Headphones,title:"Atención coordinada",text:"La intervención humana sigue siendo parte del proceso."},{icon:ShieldCheck,title:"Conexiones verificadas",text:"Los canales se habilitan al validar permisos y compatibilidad."}].map(x=>{const Icon=x.icon;return <div key={x.title} className="rounded-2xl border border-white/10 bg-white/[.035] p-5"><Icon size={22} className="text-teal-300"/><h3 className="mt-3 text-sm font-bold">{x.title}</h3><p className="mt-2 text-xs leading-5 text-slate-400">{x.text}</p></div>})}</div></div></section>

      <section id="planes" className="scroll-mt-24 relative z-10 mx-auto max-w-[1500px] px-5 pb-14 sm:px-8 lg:px-12"><div className="flex flex-col items-start justify-between gap-5 rounded-[24px] border border-teal-300/20 bg-gradient-to-r from-[#102b36] via-[#0c2436] to-[#0a1b32] p-7 sm:flex-row sm:items-center sm:p-9"><div><p className="text-xs font-bold tracking-[.2em] text-teal-300">CRECE A TU RITMO</p><h2 className="mt-3 text-2xl font-black sm:text-3xl">Tu negocio merece un sistema conectado.</h2><p className="mt-2 text-sm text-slate-400">Conoce MowBot y empieza configurando tu espacio de trabajo.</p></div><Link href="/login" className="inline-flex shrink-0 items-center gap-3 rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-6 py-4 text-sm font-extrabold text-[#03202b] transition hover:-translate-y-1">Crear mi espacio <ArrowRight size={17}/></Link></div></section>

      <section id="soporte" className="scroll-mt-24 relative z-10 border-t border-white/10 bg-[#041222]/80"><div className="mx-auto grid max-w-[1500px] gap-8 px-5 py-12 sm:px-8 lg:grid-cols-[.7fr_1.3fr] lg:px-12"><div><p className="text-xs font-bold tracking-[.2em] text-cyan-300">SOPORTE Y TRANSPARENCIA</p><h2 className="mt-3 text-2xl font-black">Preguntas frecuentes</h2><p className="mt-3 text-sm leading-6 text-slate-400">Lo importante, claro desde el inicio.</p></div><div className="space-y-2">{faqs.map((faq,i)=><div key={faq.q} className="overflow-hidden rounded-xl border border-white/10 bg-white/[.035]"><button onClick={()=>setOpenFaq(openFaq===i?null:i)} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold"><span>{faq.q}</span><ChevronDown size={17} className={openFaq===i?"rotate-180 text-cyan-300 transition":"text-slate-500 transition"}/></button>{openFaq===i&&<p className="px-5 pb-5 text-xs leading-6 text-slate-400">{faq.a}</p>}</div>)}</div></div></section>

      <footer id="contacto" className="scroll-mt-24 relative z-10 overflow-hidden border-t border-cyan-300/15 bg-gradient-to-r from-[#06233a] via-[#07313b] to-[#071d35]"><div className="mx-auto flex max-w-[1500px] flex-col items-center justify-between gap-5 px-5 py-7 text-center sm:px-8 md:flex-row md:text-left lg:px-12"><div className="flex items-center gap-3"><Crown size={23} className="text-cyan-300"/><p className="text-xs text-slate-200">MowBot: tecnología, innovación y compromiso con tu negocio.</p></div><Link href="/login" className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-300 to-blue-400 px-6 py-3 text-xs font-extrabold text-[#03202b] transition hover:-translate-y-0.5">Iniciar sesión <ArrowRight size={15}/></Link></div><div className="border-t border-white/[.06] px-5 py-4 text-center text-[10px] text-slate-500">© {new Date().getFullYear()} MowBot Business OS. Todos los derechos reservados.</div></footer>
    </main>
  );
}
