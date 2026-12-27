"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bot,
  Building2,
  BookOpen,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Radio,
  Sparkles,
} from "lucide-react";

interface AppNavigationProps {
  workspaceName: string;
  role: string;
  signOutAction: () => Promise<void>;
}

const navItems = [
  { href: "/app", label: "Resumen", Icon: LayoutDashboard },
  { href: "/app/settings", label: "Perfil del negocio", Icon: Building2 },
  { href: "/app/knowledge", label: "Base de conocimiento", Icon: BookOpen },
  { href: "/app/assistant", label: "Asistente", Icon: Bot },
  { href: "/app/inbox", label: "Conversaciones", Icon: MessageSquare },
  { href: "/app/channels", label: "Canales y WhatsApp", Icon: Radio },
];

export default function AppNavigation({
  workspaceName,
  role,
  signOutAction,
}: AppNavigationProps) {
  const pathname = usePathname();

  return (
    <aside className="flex h-full w-full flex-col justify-between border-r border-cyan-300/15 bg-gradient-to-b from-[#061121] via-[#071426] to-[#0b0e22] px-4 py-6 text-slate-100">
      <div className="space-y-6">
        <Link href="/" className="flex items-center gap-3 px-2">
          <img
            src="/mowbot-logo.svg"
            alt="MowBot Business OS"
            className="h-10 w-auto max-w-[180px] object-contain"
          />
        </Link>

        <div className="relative overflow-hidden rounded-2xl border border-cyan-300/30 bg-gradient-to-br from-cyan-400/15 via-[#0b233d] to-[#161333] p-4 shadow-[0_12px_32px_rgba(34,211,238,.14)]">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-extrabold uppercase tracking-[.2em] text-cyan-300">
              Espacio activo
            </span>
            <span className="h-2 w-2 shrink-0 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,.9)]" />
          </div>
          <p className="mt-2 break-words text-base font-extrabold leading-snug text-white">
            {workspaceName}
          </p>
          <p className="mt-1 inline-flex items-center gap-1 text-[11px] text-cyan-100/75">
            <Sparkles size={12} className="text-cyan-300" /> Entorno aislado
          </p>
        </div>

        <nav aria-label="Menú del espacio" className="space-y-1">
          <p className="px-3 pb-2 text-[10px] font-bold uppercase tracking-[.2em] text-slate-500">
            Tu espacio
          </p>
          {navItems.map(({ href, label, Icon }) => {
            const active =
              href === "/app" ? pathname === "/app" : pathname.startsWith(href);
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`group relative flex items-center gap-3 rounded-2xl px-3.5 py-2.5 text-sm font-medium transition duration-200 ${
                  active
                    ? "border border-cyan-300/35 bg-gradient-to-r from-cyan-400/20 to-violet-400/10 text-white shadow-[0_0_24px_rgba(34,211,238,.14)]"
                    : "border border-transparent text-slate-300 hover:border-white/10 hover:bg-white/[.04] hover:text-white"
                }`}
              >
                {active && (
                  <span className="h-5 w-1 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,.9)]" />
                )}
                <Icon
                  size={17}
                  className={
                    active
                      ? "text-cyan-300"
                      : "text-slate-400 transition group-hover:text-cyan-200"
                  }
                />
                <span className="truncate">{label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
        <div className="min-w-0">
          <p className="text-xs font-bold text-white">Tu acceso</p>
          <p className="truncate text-[11px] capitalize text-slate-400">{role}</p>
        </div>
        <form action={signOutAction}>
          <button
            type="submit"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-300/40 hover:bg-cyan-400/10"
          >
            <LogOut size={14} /> Cerrar sesión
          </button>
        </form>
      </div>
    </aside>
  );
}
