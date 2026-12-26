"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  { href: "/app", label: "Resumen", icon: "⌂" },
  { href: "/app/settings", label: "Perfil del negocio", icon: "▤" },
  { href: "/app/knowledge", label: "Base de conocimiento", icon: "▧" },
  { href: "/app/assistant", label: "Asistente", icon: "✳" },
  { href: "/app/inbox", label: "Conversaciones", icon: "◌" },
  { href: "/app/channels", label: "Canales y WhatsApp", icon: "◉" },
];

export default function AppNavigation() {
  const pathname = usePathname();

  return (
    <nav aria-label="Navegación principal" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
      {items.map(item => {
        const active = item.href === "/app" ? pathname === "/app" : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            prefetch
            aria-current={active ? "page" : undefined}
            className={`group relative flex shrink-0 items-center gap-3 overflow-hidden rounded-xl border px-3 py-3 text-sm transition-all duration-200 ease-out focus-visible:outline-violet-300 ${active ? "border-violet-300/20 bg-gradient-to-r from-violet-400/[.14] to-indigo-400/[.06] text-violet-100 shadow-[inset_0_0_24px_rgba(139,92,246,.045)]" : "border-transparent text-zinc-400 hover:translate-x-0.5 hover:border-white/[.07] hover:bg-white/[.045] hover:text-zinc-100"}`}
          >
            {active && <span aria-hidden="true" className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-violet-300 shadow-[0_0_12px_rgba(196,181,253,.8)]" />}
            <span aria-hidden="true" className={`flex h-7 w-7 items-center justify-center rounded-lg text-base transition-all duration-200 ${active ? "bg-violet-300/10 text-violet-200" : "text-zinc-500 group-hover:scale-110 group-hover:text-violet-200"}`}>{item.icon}</span>
            <span className="relative flex-1">{item.label}</span>
            <span aria-hidden="true" className={`text-xs transition-all duration-200 ${active ? "translate-x-0 text-violet-300 opacity-100" : "-translate-x-1 text-zinc-600 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`}>›</span>
          </Link>
        );
      })}
    </nav>
  );
}
