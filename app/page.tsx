"use client";

import {
  Activity, ArrowDownRight, ArrowUpRight, Bot, ChevronDown, CircleHelp,
  Command, CreditCard, LayoutDashboard, MessageCircle, MoreHorizontal,
  Package, Plus, Search, Send, Settings2, ShoppingBag, Sparkles,
  Users, Workflow, Zap, Bell, Menu, X
} from "lucide-react";
import { useState } from "react";
import Link from "next/link";

const navGroups = [
  { title: "GENERAL", items: [{ label: "Resumen", icon: LayoutDashboard }, { label: "Conversaciones", icon: MessageCircle, count: "8" }, { label: "Agentes IA", icon: Bot }, { label: "Clientes", icon: Users }] },
  { title: "GESTIÓN COMERCIAL", items: [{ label: "Pedidos", icon: ShoppingBag }, { label: "Productos", icon: Package }, { label: "Automatizaciones", icon: Workflow }] },
];

const conversations = [
  { initials: "MC", name: "María Cárdenas", channel: "WhatsApp", message: "Hola, quisiera saber si tienen stock disponible.", time: "2 min", color: "violet", unread: true },
  { initials: "JP", name: "José Pérez", channel: "Instagram", message: "¿Cuánto demora el envío a Miraflores?", time: "14 min", color: "blue", unread: true },
  { initials: "AL", name: "Andrea López", channel: "WhatsApp", message: "Perfecto, muchas gracias por la información.", time: "38 min", color: "pink", unread: false },
];

const bars = [34, 48, 41, 63, 54, 72, 59, 82, 68, 91, 76, 100];

export default function Home() {
  const [active, setActive] = useState("Resumen");
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <main className="min-h-screen">
      <div className="flex min-h-screen">
        {mobileOpen && <button aria-label="Cerrar menú" onClick={() => setMobileOpen(false)} className="fixed inset-0 z-30 bg-black/70 lg:hidden" />}
        <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-white/[0.07] bg-[#0d0d16] transition-transform lg:static lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}>
          <div className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-6">
            <a href="#" className="flex items-center gap-3">
              <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600 shadow-lg shadow-violet-950/50"><Bot size={21} /></div>
              <div><div className="text-[17px] font-bold tracking-[0.16em]">MOWBOT</div><div className="text-[9px] tracking-[0.19em] text-violet-300/70">BUSINESS OS</div></div>
            </a>
            <button onClick={() => setMobileOpen(false)} className="text-zinc-500 lg:hidden"><X size={18} /></button>
          </div>

          <div className="px-4 pt-5">
            <button className="flex w-full items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.035] p-3 text-left hover:bg-white/[0.06]">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-fuchsia-500/20 to-violet-500/20 text-xs font-semibold text-violet-200">DS</div>
              <div className="min-w-0 flex-1"><div className="truncate text-xs font-semibold text-zinc-100">Demo Store</div><div className="mt-0.5 text-[10px] text-zinc-500">Plan de prueba</div></div>
              <ChevronDown size={15} className="text-zinc-500" />
            </button>
          </div>

          <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">
            {navGroups.map(group => <div key={group.title}>
              <p className="mb-3 px-3 text-[9px] font-semibold tracking-[0.16em] text-zinc-600">{group.title}</p>
              <div className="space-y-1">{group.items.map(item => {
                const Icon = item.icon; const selected = active === item.label;
                return <button key={item.label} onClick={() => { setActive(item.label); setMobileOpen(false); }} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[12px] transition ${selected ? "bg-violet-500/12 text-violet-200 ring-1 ring-violet-400/15" : "text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"}`}>
                  <Icon size={16} strokeWidth={1.8} /><span className="flex-1">{item.label}</span>{item.count && <span className="rounded-md bg-violet-500/15 px-1.5 py-0.5 text-[9px] text-violet-300">{item.count}</span>}
                </button>;
              })}</div>
            </div>)}
          </nav>

          <div className="border-t border-white/[0.07] p-4">
            <button className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-zinc-500 hover:bg-white/[0.04] hover:text-zinc-200"><Settings2 size={16} />Configuración</button>
            <div className="mt-3 flex items-center gap-3 rounded-xl bg-white/[0.035] p-3">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-800 text-[10px] font-semibold">MW</div>
              <div className="min-w-0 flex-1"><div className="text-xs font-medium">Mowy</div><div className="text-[10px] text-zinc-600">Administrador</div></div>
              <MoreHorizontal size={17} className="text-zinc-600" />
            </div>
          </div>
        </aside>

        <section className="min-w-0 flex-1">
          <header className="flex h-[76px] items-center justify-between border-b border-white/[0.07] px-5 sm:px-8">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileOpen(true)} className="text-zinc-400 lg:hidden"><Menu size={20} /></button>
              <div className="hidden items-center gap-2 text-xs text-zinc-600 sm:flex"><span>Workspace</span><span>/</span><span className="text-zinc-300">{active}</span></div>
              <div className="text-sm font-semibold sm:hidden">{active}</div>
            </div>
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="hidden h-9 items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.025] px-3 text-[11px] text-zinc-500 sm:flex"><Search size={14} />Buscar<span className="ml-5 rounded border border-white/10 px-1.5 py-0.5 text-[9px]">⌘ K</span></button>
              <button aria-label="Ayuda" className="text-zinc-500 hover:text-zinc-200"><CircleHelp size={17} /></button>
              <button aria-label="Notificaciones" className="relative text-zinc-500 hover:text-zinc-200"><Bell size={17} /><span className="absolute -right-1 -top-1 h-1.5 w-1.5 rounded-full bg-violet-400" /></button>
              <div className="h-7 w-px bg-white/10" />
              <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 text-[10px] font-bold">MW</div>
            </div>
          </header>

          <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div><div className="mb-2 flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-violet-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />Tu espacio de trabajo</div><h1 className="text-2xl font-semibold tracking-tight text-white sm:text-[28px]">Buenos días, Mowy <span className="inline-block">✦</span></h1><p className="mt-2 text-xs text-zinc-500">Vista demostrativa: los indicadores se conectarán a los datos reales de tu negocio.</p></div>
              <Link href="/setup" className="inline-flex h-10 items-center justify-center gap-2 self-start rounded-lg bg-violet-500 px-4 text-xs font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:bg-violet-400 sm:self-auto"><Plus size={15} />Configurar negocio</Link>
            </div>

            <div className="mb-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {[
                { label: "Ventas del mes", value: "S/ 8,420", delta: "+12.8%", up: true, icon: CreditCard, note: "vs. mes anterior" },
                { label: "Conversaciones", value: "1,284", delta: "+8.2%", up: true, icon: MessageCircle, note: "vs. mes anterior" },
                { label: "Nuevos clientes", value: "86", delta: "+5.4%", up: true, icon: Users, note: "vs. mes anterior" },
                { label: "Pedidos pendientes", value: "12", delta: "3 urgentes", up: false, icon: ShoppingBag, note: "requieren atención" },
              ].map((stat) => { const Icon = stat.icon; return <div key={stat.label} className="rounded-xl border border-white/[0.07] bg-[#11111b]/90 p-4 transition hover:border-violet-400/20">
                <div className="mb-4 flex items-center justify-between"><span className="text-[11px] text-zinc-500">{stat.label}</span><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Icon size={15} /></span></div>
                <div className="flex items-end justify-between gap-2"><span className="text-[25px] font-semibold tracking-tight text-zinc-100">{stat.value}</span><span className={`mb-1 flex items-center gap-1 rounded-md px-1.5 py-1 text-[9px] ${stat.up ? "bg-emerald-400/10 text-emerald-400" : "bg-amber-400/10 text-amber-300"}`}>{stat.up ? <ArrowUpRight size={11} /> : <Activity size={11} />}{stat.delta}</span></div>
                <p className="mt-1 text-[10px] text-zinc-600">{stat.note}</p>
              </div>; })}
            </div>

            <div className="mb-6 grid gap-4 xl:grid-cols-[1.65fr_1fr]">
              <div className="rounded-xl border border-white/[0.07] bg-[#11111b]/90 p-5 sm:p-6">
                <div className="mb-6 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Rendimiento de ventas</h2><p className="mt-1 text-[10px] text-zinc-600">Ingresos durante los últimos 12 meses</p></div><button className="rounded-lg border border-white/[0.08] px-3 py-2 text-[10px] text-zinc-400">Este año <ChevronDown size={12} className="ml-2 inline" /></button></div>
                <div className="mb-3 flex items-end gap-2"><span className="text-2xl font-semibold">S/ 8,420</span><span className="mb-1 flex items-center text-[10px] text-emerald-400"><ArrowUpRight size={13} />12.8%</span></div>
                <div className="flex h-[150px] items-end gap-2 border-b border-white/[0.07] pb-2">{bars.map((height, i) => <div key={i} className="group relative flex h-full flex-1 items-end"><div style={{ height: `${height}%` }} className={`w-full rounded-t-[4px] transition-all group-hover:bg-violet-400 ${i === 11 ? "bg-gradient-to-t from-violet-700 to-violet-400" : "bg-violet-500/25"}`} /></div>)}</div>
                <div className="mt-3 flex justify-between text-[9px] text-zinc-600"><span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span><span>Jul</span><span>Ago</span><span>Sep</span><span>Oct</span><span>Nov</span><span>Dic</span></div>
              </div>

              <div className="relative overflow-hidden rounded-xl border border-violet-400/15 bg-gradient-to-br from-[#1b1530] via-[#151326] to-[#11111b] p-5 sm:p-6">
                <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full bg-violet-500/10 blur-3xl" />
                <div className="relative"><div className="mb-5 flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-lg bg-violet-400/15 text-violet-300"><Sparkles size={16} /></span><span className="text-[10px] font-semibold uppercase tracking-[0.15em] text-violet-200">MOWBOT Intelligence</span></div>
                <h2 className="max-w-[240px] text-lg font-semibold leading-snug">Tu negocio está en movimiento.</h2><p className="mt-2 max-w-[260px] text-[11px] leading-5 text-zinc-400">Tus agentes atendieron 1,284 conversaciones este mes. Aquí tienes una oportunidad para mejorar.</p>
                <div className="mt-5 rounded-lg border border-white/[0.08] bg-black/20 p-3"><div className="flex items-center gap-2 text-[10px] font-medium text-violet-200"><Zap size={12} />Oportunidad detectada</div><p className="mt-2 text-[11px] leading-5 text-zinc-300">Hay 3 conversaciones sin respuesta desde hace más de 30 minutos.</p></div>
                <button className="mt-4 inline-flex items-center gap-2 text-[10px] font-semibold text-violet-300 hover:text-violet-200">Revisar conversaciones <ArrowUpRight size={13} /></button></div>
              </div>
            </div>

            <div className="grid gap-4 xl:grid-cols-[1.4fr_1fr]">
              <div className="rounded-xl border border-white/[0.07] bg-[#11111b]/90 p-5">
                <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Conversaciones recientes</h2><p className="mt-1 text-[10px] text-zinc-600">Actividad de tus canales conectados</p></div><button onClick={() => setActive("Conversaciones")} className="text-[10px] font-medium text-violet-300 hover:text-violet-200">Ver todas <ArrowUpRight size={12} className="ml-1 inline" /></button></div>
                <div className="space-y-1">{conversations.map((chat) => <div key={chat.name} className="flex items-center gap-3 rounded-lg px-2 py-3 transition hover:bg-white/[0.025]"><div className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-[10px] font-semibold ${chat.color === "violet" ? "bg-violet-500/15 text-violet-300" : chat.color === "blue" ? "bg-sky-500/15 text-sky-300" : "bg-pink-500/15 text-pink-300"}`}>{chat.initials}</div><div className="min-w-0 flex-1"><div className="flex items-center gap-2"><span className="text-[11px] font-medium text-zinc-200">{chat.name}</span><span className="text-[9px] text-zinc-600">{chat.channel}</span></div><p className="mt-1 truncate text-[10px] text-zinc-500">{chat.message}</p></div><div className="flex shrink-0 flex-col items-end gap-1"><span className="text-[9px] text-zinc-600">{chat.time}</span>{chat.unread && <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />}</div></div>)}</div>
              </div>
              <div className="rounded-xl border border-white/[0.07] bg-[#11111b]/90 p-5">
                <div className="mb-5 flex items-center justify-between"><div><h2 className="text-sm font-semibold">Actividad de agentes</h2><p className="mt-1 text-[10px] text-zinc-600">Estado de tus asistentes IA</p></div><button aria-label="Más opciones" className="text-zinc-600"><MoreHorizontal size={17} /></button></div>
                <div className="space-y-4">{[{ name: "Agente de ventas", detail: "WhatsApp · Instagram", status: "Activo", icon: Bot }, { name: "Asistente de soporte", detail: "WhatsApp", status: "Activo", icon: MessageCircle }, { name: "Seguimiento de pedidos", detail: "Automatización", status: "Pausado", icon: Workflow }].map(agent => { const Icon = agent.icon; return <div key={agent.name} className="flex items-center gap-3"><div className="grid h-9 w-9 place-items-center rounded-lg bg-white/[0.04] text-zinc-400"><Icon size={16} /></div><div className="min-w-0 flex-1"><p className="text-[11px] font-medium text-zinc-200">{agent.name}</p><p className="mt-1 text-[9px] text-zinc-600">{agent.detail}</p></div><span className={`flex items-center gap-1.5 text-[9px] ${agent.status === "Activo" ? "text-emerald-400" : "text-zinc-500"}`}><span className={`h-1.5 w-1.5 rounded-full ${agent.status === "Activo" ? "bg-emerald-400" : "bg-zinc-600"}`} />{agent.status}</span></div>; })}</div>
                <div className="mt-5 border-t border-white/[0.07] pt-4"><button onClick={() => setActive("Agentes IA")} className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/[0.08] py-2.5 text-[10px] font-medium text-zinc-400 transition hover:border-violet-400/30 hover:text-violet-200"><Plus size={13} />Gestionar agentes</button></div>
              </div>
            </div>
            <footer className="mt-8 flex flex-col justify-between gap-2 border-t border-white/[0.06] pt-5 text-[9px] text-zinc-700 sm:flex-row"><span>© 2026 MOWBOT. Todo tu negocio, en un solo lugar.</span><span>Vista de demostración · Los datos no son reales</span></footer>
          </div>
        </section>
      </div>
    </main>
  );
}
