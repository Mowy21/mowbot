import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { signOut } from "./actions";
import AppNavigation from "./app-navigation";

export const dynamic = "force-dynamic";

export default async function WorkspaceLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members").select("workspace_id, role").eq("user_id", userId).limit(1);
  if (membershipError) return <main className="min-h-screen bg-[#080b12] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#111824] p-6"><h1 className="text-lg font-semibold">No pudimos verificar tu espacio</h1><p className="mt-2 text-sm leading-6 text-zinc-400">No se pudo consultar tu membresía. Actualiza la página y vuelve a intentarlo.</p></div></main>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces").select("name, slug").eq("id", membership.workspace_id).single();
  if (workspaceError || !workspace) {
    return <main className="min-h-screen bg-[#080b12] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#111824] p-6"><h1 className="text-lg font-semibold">No pudimos cargar el espacio</h1><p className="mt-2 text-sm text-zinc-400">La información del espacio no está disponible en este momento.</p></div></main>;
  }

  return (
    <div className="min-h-screen text-zinc-100 lg:grid lg:grid-cols-[276px_minmax(0,1fr)]">
      <aside className="relative border-b border-white/[.08] bg-[#0a111b]/95 px-4 py-5 backdrop-blur-2xl lg:sticky lg:top-0 lg:flex lg:h-screen lg:min-h-screen lg:flex-col lg:border-b-0 lg:border-r lg:border-white/[.08] lg:px-5 lg:py-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(ellipse_at_top,rgba(20,184,166,.17),transparent_68%)]" />
        <Link href="/app" className="relative flex items-center gap-3 px-2">
          <span className="relative flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-300 via-cyan-500 to-blue-600 text-base font-black text-[#041014] shadow-[0_8px_30px_rgba(20,184,166,.28)]">M<span className="absolute -right-1 -top-1 h-3 w-3 rounded-full border-2 border-[#0a111b] bg-lime-300" /></span>
          <span><span className="block text-sm font-black tracking-[.2em] text-white">MOWBOT</span><span className="mt-1 block text-[9px] font-semibold tracking-[.24em] text-teal-300/70">BUSINESS OS</span></span>
        </Link>
        <div className="relative mt-8 overflow-hidden rounded-2xl border border-teal-300/15 bg-gradient-to-br from-teal-300/[.10] via-white/[.035] to-blue-400/[.04] p-4 shadow-[0_12px_40px_rgba(0,0,0,.16)]">
          <div className="flex items-center justify-between"><p className="text-[9px] font-bold uppercase tracking-[.2em] text-teal-200/75">Espacio activo</p><span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_12px_rgba(190,242,100,.8)]" /></div>
          <p className="mt-2 truncate text-sm font-bold text-white">{workspace.name}</p>
          <p className="mt-1 truncate font-mono text-[10px] text-slate-400">{workspace.slug}</p>
        </div>
        <div className="relative mt-8"><p className="mb-3 px-3 text-[9px] font-bold uppercase tracking-[.22em] text-slate-600">Tu espacio</p><AppNavigation /></div>
        <div className="relative mt-6 overflow-hidden rounded-2xl border border-blue-300/10 bg-gradient-to-br from-blue-400/[.09] to-teal-300/[.04] p-4 lg:mt-auto">
          <div className="absolute -right-7 -top-8 h-24 w-24 rounded-full bg-teal-300/10 blur-2xl" />
          <div className="relative flex items-center gap-2"><span className="flex h-6 w-6 items-center justify-center rounded-lg bg-teal-300/10 text-xs text-teal-200">✦</span><p className="text-xs font-semibold text-slate-100">Centro de operaciones</p></div>
          <p className="relative mt-2 text-[11px] leading-5 text-slate-400">Tu negocio, tus canales y tu equipo en un solo lugar.</p>
        </div>
        <div className="relative mt-5 flex items-center justify-between border-t border-white/[.08] pt-4">
          <div><p className="text-xs font-semibold text-slate-200">Tu acceso</p><p className="mt-1 text-[10px] capitalize text-slate-500">{membership.role}</p></div>
          <form action={signOut}><button type="submit" className="rounded-xl border border-white/10 bg-white/[.025] px-3 py-2 text-[11px] font-medium text-slate-400 hover:border-teal-300/25 hover:bg-teal-300/[.06] hover:text-teal-100">Cerrar sesión</button></form>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/[.07] bg-[#080d15]/80 px-5 backdrop-blur-2xl sm:px-8">
          <div className="flex min-w-0 items-center gap-3"><span className="hidden h-7 w-1 rounded-full bg-gradient-to-b from-teal-300 to-blue-500 sm:block" /><p className="truncate text-[11px] font-medium tracking-wide text-slate-500">PANEL DE CONTROL <span className="mx-2 text-slate-700">/</span> <span className="text-slate-200">{workspace.name}</span></p></div>
          <span className="ml-4 flex shrink-0 items-center gap-2 rounded-full border border-lime-300/15 bg-lime-300/[.055] px-3 py-1.5 text-[9px] font-semibold tracking-wide text-lime-200"><span className="h-1.5 w-1.5 rounded-full bg-lime-300 shadow-[0_0_9px_rgba(190,242,100,.75)]" /> SESIÓN ACTIVA</span>
        </header>
        <div className="px-4 py-7 sm:px-8 sm:py-10">{children}</div>
      </div>
    </div>
  );
}
