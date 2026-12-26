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
            aria-current={active ? "page" : undefined}
            className={`flex shrink-0 items-center gap-3 rounded-xl px-3 py-3 text-sm transition ${active ? "border border-violet-400/20 bg-violet-400/10 text-violet-200" : "border border-transparent text-zinc-400 hover:bg-white/[.04] hover:text-zinc-100"}`}
          >
            <span aria-hidden="true" className="w-5 text-center text-base">{item.icon}</span>
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
