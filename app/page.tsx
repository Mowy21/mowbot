"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Activity, Bot, Building2, Check, ChevronRight, CircleHelp, CreditCard,
  LayoutDashboard, LogOut, Menu, MessageCircle, Package, Plus, Search,
  Settings, ShoppingBag, Sparkles, Users, Workflow, X, Trash2, Save,
  ShieldCheck, PlugZap, Clock3, ArrowUpRight, Bell
} from "lucide-react";

type Section = "Resumen" | "Conversaciones" | "Agentes IA" | "Clientes" | "Pedidos" | "Productos" | "Base de conocimiento" | "Automatizaciones" | "Configuración";
type Product = { id: string; name: string; price: string; stock: string };
type Knowledge = { id: string; title: string; body: string };

const navigation: { group: string; items: { label: Section; icon: typeof LayoutDashboard }[] }[] = [
  { group: "GENERAL", items: [
    { label: "Resumen", icon: LayoutDashboard },
    { label: "Conversaciones", icon: MessageCircle },
    { label: "Agentes IA", icon: Bot },
    { label: "Base de conocimiento", icon: Sparkles },
    { label: "Clientes", icon: Users },
  ]},
  { group: "GESTIÓN COMERCIAL", items: [
    { label: "Pedidos", icon: ShoppingBag },
    { label: "Productos", icon: Package },
    { label: "Automatizaciones", icon: Workflow },
  ]},
  { group: "ADMINISTRACIÓN", items: [{ label: "Configuración", icon: Settings }] },
];

const sampleChats = [
  { id: "c1", name: "María Cárdenas", channel: "WhatsApp", message: "Hola, quisiera saber si tienen stock disponible.", time: "10:42", status: "Pendiente" },
  { id: "c2", name: "José Pérez", channel: "Instagram", message: "¿Cuánto demora el envío a Miraflores?", time: "10:18", status: "Atendido por IA" },
  { id: "c3", name: "Andrea López", channel: "WhatsApp", message: "Perfecto, muchas gracias por la información.", time: "Ayer", status: "Cerrada" },
];

const initialProducts: Product[] = [
  { id: "p1", name: "Producto de ejemplo A", price: "89.90", stock: "12" },
  { id: "p2", name: "Producto de ejemplo B", price: "149.00", stock: "5" },
];

const initialKnowledge: Knowledge[] = [
  { id: "k1", title: "Política de envíos", body: "Añade aquí los plazos, tarifas y zonas de entrega de tu negocio." },
  { id: "k2", title: "Medios de pago", body: "Añade aquí los medios de pago que acepta tu negocio." },
];

const titles: Record<Section, string> = {
  "Resumen": "Resumen del negocio",
  "Conversaciones": "Bandeja de conversaciones",
  "Agentes IA": "Tus agentes IA",
  "Clientes": "Directorio de clientes",
  "Pedidos": "Gestión de pedidos",
  "Productos": "Catálogo de productos",
  "Base de conocimiento": "Base de conocimiento",
  "Automatizaciones": "Automatizaciones",
  "Configuración": "Configuración del espacio",
};

function Panel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-white/[.08] bg-[#11111b] p-5 ${className}`}>{children}</section>;
}

function Field({ label, value, onChange, placeholder = "" }: { label: string; value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <label className="block text-xs text-zinc-400"><span className="mb-2 block">{label}</span><input className="w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-400/60" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} /></label>;
}

export default function Home() {
  const [section, setSection] = useState<Section>("Resumen");
  const [menuOpen, setMenuOpen] = useState(false);
  const [demoMode, setDemoMode] = useState(false);
  const [businessName, setBusinessName] = useState("Mi negocio");
  const [businessCategory, setBusinessCategory] = useState("Comercio");
  const [businessDescription, setBusinessDescription] = useState("");
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [knowledge, setKnowledge] = useState<Knowledge[]>(initialKnowledge);
  const [newProduct, setNewProduct] = useState("");
  const [newPrice, setNewPrice] = useState("");
  const [newKnowledgeTitle, setNewKnowledgeTitle] = useState("");
  const [newKnowledgeBody, setNewKnowledgeBody] = useState("");
  const [search, setSearch] = useState("");
  const [notice, setNotice] = useState("");
  const [selectedChat, setSelectedChat] = useState("c1");

  useEffect(() => {
    const saved = localStorage.getItem("mowbot-demo-state");
    if (saved) {
      try {
        const data = JSON.parse(saved);
        if (typeof data.businessName === "string") setBusinessName(data.businessName);
        if (typeof data.businessCategory === "string") setBusinessCategory(data.businessCategory);
        if (typeof data.businessDescription === "string") setBusinessDescription(data.businessDescription);
        if (Array.isArray(data.products)) setProducts(data.products);
        if (Array.isArray(data.knowledge)) setKnowledge(data.knowledge);
      } catch { localStorage.removeItem("mowbot-demo-state"); }
    }
  }, []);

  useEffect(() => {
    if (!demoMode) return;
    localStorage.setItem("mowbot-demo-state", JSON.stringify({ businessName, businessCategory, businessDescription, products, knowledge }));
  }, [demoMode, businessName, businessCategory, businessDescription, products, knowledge]);

  function enterDemo() {
    setDemoMode(true);
  }
  function leaveDemo() {
    setDemoMode(false);
  }
  function addProduct() {
    if (!newProduct.trim() || !newPrice.trim()) { setNotice("Completa el nombre y el precio."); return; }
    setProducts(items => [...items, { id: crypto.randomUUID(), name: newProduct.trim(), price: newPrice.trim(), stock: "0" }]);
    setNewProduct(""); setNewPrice(""); setNotice("Producto añadido a esta demostración.");
  }
  function addKnowledge() {
    if (!newKnowledgeTitle.trim() || !newKnowledgeBody.trim()) { setNotice("Completa el título y el contenido."); return; }
    setKnowledge(items => [...items, { id: crypto.randomUUID(), title: newKnowledgeTitle.trim(), body: newKnowledgeBody.trim() }]);
    setNewKnowledgeTitle(""); setNewKnowledgeBody(""); setNotice("Información añadida a esta demostración.");
  }

  const filteredProducts = useMemo(() => products.filter(p => p.name.toLowerCase().includes(search.toLowerCase())), [products, search]);
  const filteredKnowledge = useMemo(() => knowledge.filter(k => (k.title + k.body).toLowerCase().includes(search.toLowerCase())), [knowledge, search]);

  if (!demoMode) {
    return <main className="grid min-h-screen place-items-center bg-[#09090f] px-5 text-zinc-100">
      <div className="w-full max-w-md rounded-2xl border border-white/10 bg-[#11111b] p-8 shadow-2xl shadow-black/30">
        <div className="mb-8 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600"><Bot size={23}/></div><div><p className="text-lg font-bold tracking-[.18em]">MOWBOT</p><p className="text-[9px] tracking-[.22em] text-violet-300">BUSINESS OS</p></div></div>
        <p className="text-[10px] font-semibold uppercase tracking-[.2em] text-violet-300">Acceso al espacio de trabajo</p>
        <h1 className="mt-3 text-2xl font-semibold">Bienvenido a MowBot</h1>
        <p className="mt-3 text-sm leading-6 text-zinc-400">El inicio de sesión real todavía no está configurado. No existe una cuenta de administrador ni una sesión autenticada en esta versión.</p>
        <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-xs leading-5 text-amber-200"><ShieldCheck size={16} className="mb-2"/>Modo de desarrollo: puedes explorar la interfaz con datos de ejemplo. No introduzcas información real de clientes.</div>
        <button onClick={enterDemo} className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-400">Explorar demostración <ChevronRight size={16}/></button>
        <p className="mt-4 text-center text-[10px] text-zinc-600">Acceso de demostración · No crea una cuenta ni valida identidad.</p>
      </div>
    </main>;
  }

  const pageContent = () => {
    if (section === "Resumen") return <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {[{label:"Productos",value:products.length,note:"En el catálogo",icon:Package},{label:"Fuentes de conocimiento",value:knowledge.length,note:"Guardadas en este navegador",icon:Sparkles},{label:"Canales conectados",value:"0",note:"WhatsApp aún no conectado",icon:PlugZap},{label:"Agentes activos",value:"0",note:"Todavía no publicados",icon:Bot}].map(x=>{const Icon=x.icon;return <Panel key={x.label}><div className="flex items-center justify-between text-xs text-zinc-500">{x.label}<Icon size={16} className="text-violet-300"/></div><p className="mt-4 text-2xl font-semibold">{x.value}</p><p className="mt-1 text-[10px] text-zinc-600">{x.note}</p></Panel>;})}
      </div>
      <div className="mt-5 grid gap-5 xl:grid-cols-[1.3fr_.7fr]"><Panel><div className="flex items-center gap-2"><Activity size={17} className="text-violet-300"/><h2 className="text-sm font-semibold">Puesta en marcha</h2></div><p className="mt-2 text-xs leading-5 text-zinc-500">Completa estos pasos para preparar el espacio de tu negocio.</p><div className="mt-5 space-y-2">{[{label:"Completar perfil del negocio",done:!!businessDescription},{label:"Añadir productos",done:products.length>0},{label:"Crear base de conocimiento",done:knowledge.length>0},{label:"Configurar autenticación y base de datos",done:false},{label:"Conectar WhatsApp con coexistencia",done:false}].map((x,i)=><button key={x.label} onClick={()=>setSection((["Configuración","Productos","Configuración","Configuración","Configuración"] as Section[])[i])} className="flex w-full items-center gap-3 rounded-lg border border-white/[.06] p-3 text-left hover:bg-white/[.03]"><span className={`grid h-6 w-6 place-items-center rounded-full ${x.done?"bg-emerald-400/10 text-emerald-300":"bg-white/5 text-zinc-500"}`}>{x.done?<Check size={13}/>:i+1}</span><span className="flex-1 text-xs text-zinc-300">{x.label}</span><ChevronRight size={14} className="text-zinc-600"/></button>)}</div></Panel><Panel><div className="flex items-center gap-2 text-violet-200"><Sparkles size={17}/><h2 className="text-sm font-semibold">MowBot Intelligence</h2></div><h3 className="mt-4 text-lg font-semibold">Primero, una base confiable.</h3><p className="mt-2 text-xs leading-6 text-zinc-500">El asistente no responderá a clientes hasta que configuremos una base de conocimiento, validemos las respuestas y conectemos un canal autorizado.</p><button onClick={()=>setSection("Agentes IA")} className="mt-5 text-xs text-violet-300 hover:text-violet-200">Configurar agentes <ArrowUpRight size={13} className="inline"/></button></Panel></div>
    </>;
    if (section === "Productos") return <div className="grid gap-5 xl:grid-cols-[1fr_340px]"><Panel><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Catálogo</h2><span className="text-[10px] text-zinc-500">{products.length} productos de ejemplo/locales</span></div><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar producto..." className="mt-4 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-xs outline-none focus:border-violet-400/60"/><div className="mt-4 space-y-2">{filteredProducts.map(p=><div key={p.id} className="flex items-center gap-3 rounded-lg border border-white/[.06] p-3"><div className="grid h-9 w-9 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Package size={16}/></div><div className="min-w-0 flex-1"><p className="text-xs font-medium">{p.name}</p><p className="mt-1 text-[10px] text-zinc-500">Stock: {p.stock}</p></div><span className="text-xs">S/ {p.price}</span><button aria-label="Eliminar producto" onClick={()=>setProducts(items=>items.filter(x=>x.id!==p.id))} className="text-zinc-600 hover:text-red-300"><Trash2 size={14}/></button></div>)}{!filteredProducts.length&&<p className="py-8 text-center text-xs text-zinc-500">No hay coincidencias.</p>}</div></Panel><Panel><h2 className="text-sm font-semibold">Añadir producto</h2><div className="mt-4 space-y-4"><Field label="Nombre" value={newProduct} onChange={setNewProduct} placeholder="Ej. Producto principal"/><Field label="Precio (S/)" value={newPrice} onChange={setNewPrice} placeholder="99.90"/><button onClick={addProduct} className="w-full rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-semibold hover:bg-violet-400"><Plus size={14} className="mr-1 inline"/>Añadir producto</button></div></Panel></div>;
    if (section === "Base de conocimiento") return <div className="grid gap-5 xl:grid-cols-[1fr_340px]"><Panel><div className="flex items-center justify-between"><h2 className="text-sm font-semibold">Información del negocio</h2><span className="text-[10px] text-zinc-500">{knowledge.length} fuentes locales</span></div><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Buscar información..." className="mt-4 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-xs outline-none focus:border-violet-400/60"/><div className="mt-4 space-y-2">{filteredKnowledge.map(item=><div key={item.id} className="flex gap-3 rounded-lg border border-white/[.06] p-3"><div className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-violet-500/10 text-violet-300"><Sparkles size={16}/></div><div className="min-w-0 flex-1"><p className="text-xs font-medium">{item.title}</p><p className="mt-1 whitespace-pre-wrap text-[11px] leading-5 text-zinc-500">{item.body}</p></div><button aria-label="Eliminar información" onClick={()=>setKnowledge(items=>items.filter(x=>x.id!==item.id))} className="text-zinc-600 hover:text-red-300"><Trash2 size={14}/></button></div>)}{!filteredKnowledge.length&&<p className="py-8 text-center text-xs text-zinc-500">No hay información coincidente.</p>}</div></Panel><Panel><h2 className="text-sm font-semibold">Añadir información</h2><p className="mt-2 text-[11px] leading-5 text-zinc-500">Añade respuestas, políticas o detalles que el futuro asistente podrá consultar.</p><div className="mt-4 space-y-4"><Field label="Título" value={newKnowledgeTitle} onChange={setNewKnowledgeTitle} placeholder="Ej. Política de cambios"/><label className="block text-xs text-zinc-400">Contenido<textarea value={newKnowledgeBody} onChange={e=>setNewKnowledgeBody(e.target.value)} className="mt-2 min-h-32 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-400/60" placeholder="Escribe la información..."/></label><button onClick={addKnowledge} className="w-full rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-semibold hover:bg-violet-400"><Plus size={14} className="mr-1 inline"/>Guardar fuente</button></div></Panel></div>;
    if (section === "Conversaciones") return <div className="grid gap-4 lg:grid-cols-[330px_1fr]"><Panel className="p-0"><div className="border-b border-white/[.07] p-4"><h2 className="text-sm font-semibold">Bandeja de entrada</h2><p className="mt-1 text-[10px] text-zinc-500">Ejemplos, no conversaciones reales</p></div>{sampleChats.map(c=><button key={c.id} onClick={()=>setSelectedChat(c.id)} className={`flex w-full gap-3 border-b border-white/[.05] p-4 text-left ${selectedChat===c.id?"bg-violet-500/[.08]":"hover:bg-white/[.025]"}`}><span className="grid h-9 w-9 place-items-center rounded-full bg-violet-500/15 text-xs text-violet-200">{c.name.split(" ").map(s=>s[0]).slice(0,2).join("")}</span><span className="min-w-0 flex-1"><span className="flex justify-between gap-2 text-xs font-medium">{c.name}<small className="text-zinc-600">{c.time}</small></span><span className="mt-1 block truncate text-[10px] text-zinc-500">{c.message}</span><span className="mt-2 inline-block text-[9px] text-violet-300">{c.status} · {c.channel}</span></span></button>)}</Panel><Panel><div className="flex items-center justify-between"><div><h2 className="text-sm font-semibold">{sampleChats.find(c=>c.id===selectedChat)?.name}</h2><p className="mt-1 text-[10px] text-zinc-500">Vista de ejemplo · canal desconectado</p></div><span className="rounded-full bg-amber-400/10 px-2 py-1 text-[10px] text-amber-300">Sin conexión</span></div><div className="grid min-h-64 place-items-center text-center"><div><MessageCircle size={28} className="mx-auto text-zinc-700"/><p className="mt-3 text-xs text-zinc-400">El historial real aparecerá al conectar un canal.</p></div></div><div className="rounded-lg border border-white/[.06] p-3 text-[10px] text-zinc-600">El envío de mensajes está deshabilitado en esta versión.</div></Panel></div>;
    if (section === "Agentes IA") return <div className="grid gap-4 md:grid-cols-2"><Panel><Bot size={20} className="text-violet-300"/><h2 className="mt-4 text-sm font-semibold">Agente de ventas</h2><p className="mt-2 text-xs leading-5 text-zinc-500">Preparado para responder consultas sobre productos, disponibilidad y pedidos usando información verificada.</p><span className="mt-4 inline-block rounded-full bg-amber-400/10 px-2 py-1 text-[10px] text-amber-300">Borrador · no activo</span></Panel><Panel><ShieldCheck size={20} className="text-violet-300"/><h2 className="mt-4 text-sm font-semibold">Reglas de seguridad</h2><p className="mt-2 text-xs leading-5 text-zinc-500">No inventar precios, stock, políticas ni confirmaciones. Transferir a una persona cuando falte información.</p><span className="mt-4 inline-block rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] text-emerald-300">Reglas propuestas</span></Panel></div>;
    if (section === "Clientes") return <Panel><h2 className="text-sm font-semibold">Clientes</h2><div className="mt-8 py-8 text-center"><Users size={28} className="mx-auto text-zinc-700"/><p className="mt-3 text-xs text-zinc-400">Todavía no hay clientes reales.</p><p className="mt-1 text-[10px] text-zinc-600">Se mostrarán aquí cuando conectemos los canales.</p></div></Panel>;
    if (section === "Pedidos") return <Panel><div className="flex items-center gap-2"><ShoppingBag size={18} className="text-violet-300"/><h2 className="text-sm font-semibold">Pedidos</h2></div><div className="mt-8 py-8 text-center"><p className="text-xs text-zinc-400">No hay pedidos registrados.</p><p className="mt-1 text-[10px] text-zinc-600">No mostramos pedidos ficticios como si fueran reales.</p></div></Panel>;
    if (section === "Automatizaciones") return <div className="grid gap-4 md:grid-cols-2"><Panel><Workflow size={20} className="text-violet-300"/><h2 className="mt-4 text-sm font-semibold">Seguimiento de consultas</h2><p className="mt-2 text-xs leading-5 text-zinc-500">Diseña reglas para dar seguimiento cuando una conversación quede pendiente.</p><span className="mt-4 inline-block rounded-full bg-zinc-500/10 px-2 py-1 text-[10px] text-zinc-400">No configurada</span></Panel><Panel><Clock3 size={20} className="text-violet-300"/><h2 className="mt-4 text-sm font-semibold">Recordatorios de pedidos</h2><p className="mt-2 text-xs leading-5 text-zinc-500">Prepara recordatorios sujetos a consentimiento y reglas del canal.</p><span className="mt-4 inline-block rounded-full bg-zinc-500/10 px-2 py-1 text-[10px] text-zinc-400">No configurada</span></Panel></div>;
    if (section === "Configuración") return <div className="grid gap-5 xl:grid-cols-[1fr_.8fr]"><Panel><div className="flex items-center gap-2"><Building2 size={17} className="text-violet-300"/><h2 className="text-sm font-semibold">Perfil del negocio</h2></div><div className="mt-5 space-y-4"><Field label="Nombre del negocio" value={businessName} onChange={setBusinessName}/><Field label="Categoría" value={businessCategory} onChange={setBusinessCategory}/><label className="block text-xs text-zinc-400">Descripción<textarea value={businessDescription} onChange={e=>setBusinessDescription(e.target.value)} className="mt-2 min-h-28 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-2.5 text-sm text-zinc-100 outline-none focus:border-violet-400/60" placeholder="Describe qué ofrece tu negocio..."/></label><button onClick={()=>setNotice("Los cambios se guardan localmente en este navegador, no en un servidor.")} className="rounded-lg bg-violet-500 px-4 py-2.5 text-xs font-semibold hover:bg-violet-400"><Save size={14} className="mr-1 inline"/>Guardar perfil</button></div></Panel><Panel><PlugZap size={18} className="text-violet-300"/><h2 className="mt-3 text-sm font-semibold">Canales e integraciones</h2><p className="mt-2 text-xs leading-5 text-zinc-500">WhatsApp Business todavía no está conectado. La integración se habilitará cuando validemos el proveedor y el flujo oficial de coexistencia.</p><span className="mt-4 inline-block rounded-full bg-amber-400/10 px-2 py-1 text-[10px] text-amber-300">Pendiente de integración</span></Panel><Panel><ShieldCheck size={18} className="text-violet-300"/><h2 className="mt-3 text-sm font-semibold">Cuenta y seguridad</h2><p className="mt-2 text-xs leading-5 text-zinc-500">La autenticación y los permisos multiempresa aún no están conectados. El modo de demostración no protege datos.</p><button onClick={leaveDemo} className="mt-4 text-xs text-red-300 hover:text-red-200"><LogOut size={13} className="mr-1 inline"/>Salir de la demostración</button></Panel></div>;
    return null;
  };

  return <main className="min-h-screen bg-[#09090f] text-zinc-100"><div className="flex min-h-screen">
    {menuOpen && <button aria-label="Cerrar menú" onClick={()=>setMenuOpen(false)} className="fixed inset-0 z-30 bg-black/70 lg:hidden"/>}
    <aside className={`fixed inset-y-0 left-0 z-40 flex w-[250px] flex-col border-r border-white/[.07] bg-[#0d0d16] transition-transform lg:static lg:translate-x-0 ${menuOpen?"translate-x-0":"-translate-x-full"}`}>
      <div className="flex h-[76px] items-center gap-3 border-b border-white/[.07] px-6"><div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-indigo-600"><Bot size={21}/></div><div><p className="text-[16px] font-bold tracking-[.16em]">MOWBOT</p><p className="text-[9px] tracking-[.2em] text-violet-300/70">BUSINESS OS</p></div><button onClick={()=>setMenuOpen(false)} className="ml-auto text-zinc-500 lg:hidden"><X size={18}/></button></div>
      <div className="px-4 pt-5"><div className="flex items-center gap-3 rounded-xl border border-white/[.08] bg-white/[.035] p-3"><div className="grid h-8 w-8 place-items-center rounded-lg bg-violet-500/15 text-xs font-semibold text-violet-200">MB</div><div className="min-w-0"><p className="truncate text-xs font-semibold">{businessName}</p><p className="mt-0.5 text-[10px] text-zinc-500">Espacio de demostración</p></div></div></div>
      <nav className="flex-1 space-y-7 overflow-y-auto px-4 py-7">{navigation.map(group=><div key={group.group}><p className="mb-3 px-3 text-[9px] font-semibold tracking-[.16em] text-zinc-600">{group.group}</p><div className="space-y-1">{group.items.map(item=>{const Icon=item.icon;return <button key={item.label} onClick={()=>{setSection(item.label);setMenuOpen(false);setSearch("");setNotice("");}} className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-xs transition ${section===item.label?"bg-violet-500/15 text-violet-200 ring-1 ring-violet-400/15":"text-zinc-500 hover:bg-white/[.04] hover:text-zinc-200"}`}><Icon size={16}/><span className="flex-1">{item.label}</span></button>})}</div></div>)}</nav>
      <div className="border-t border-white/[.07] p-4"><div className="flex items-center gap-3 rounded-xl bg-white/[.035] p-3"><div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-800 text-[10px] font-semibold">DE</div><div className="min-w-0 flex-1"><p className="text-xs font-medium">Modo demostración</p><p className="text-[10px] text-zinc-600">Sin cuenta autenticada</p></div><button onClick={leaveDemo} title="Salir" className="text-zinc-500 hover:text-white"><LogOut size={15}/></button></div></div>
    </aside>
    <section className="min-w-0 flex-1"><header className="flex h-[76px] items-center justify-between border-b border-white/[.07] px-5 sm:px-8"><div className="flex items-center gap-3"><button onClick={()=>setMenuOpen(true)} className="text-zinc-400 lg:hidden"><Menu size={20}/></button><div className="text-xs text-zinc-600">Workspace <span className="mx-2">/</span><span className="text-zinc-300">{section}</span></div></div><div className="flex items-center gap-3"><span className="rounded-full border border-amber-400/15 bg-amber-400/[.06] px-2.5 py-1.5 text-[10px] text-amber-300">DEMO · DATOS LOCALES</span><button title="Ayuda" className="text-zinc-500"><CircleHelp size={17}/></button><Bell size={16} className="text-zinc-600"/></div></header>
      <div className="mx-auto max-w-[1450px] px-5 py-8 sm:px-8 lg:px-10"><div className="mb-7"><p className="mb-2 text-[10px] font-semibold uppercase tracking-[.18em] text-violet-300">MOWBOT WORKSPACE</p><h1 className="text-2xl font-semibold tracking-tight sm:text-[28px]">{titles[section]}</h1><p className="mt-2 text-xs text-zinc-500">Exploración local del producto · las integraciones reales aún no están activas.</p></div>
        {notice&&<div className="mb-5 rounded-lg border border-violet-400/15 bg-violet-400/[.05] px-3 py-2.5 text-xs text-violet-200">{notice}</div>}
        {pageContent()}
        <footer className="mt-10 flex flex-col justify-between gap-2 border-t border-white/[.06] pt-5 text-[9px] text-zinc-700 sm:flex-row"><span>© 2026 MOWBOT · Business OS</span><span>Vista de demostración · No es un servicio de producción</span></footer>
      </div>
    </section>
  </div></main>;
}
