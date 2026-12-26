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
  if (membershipError) {
    return <main className="min-h-screen bg-[#09090f] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos verificar tu espacio</h1><p className="mt-2 text-sm leading-6 text-zinc-400">No se pudo consultar tu membresía. Actualiza la página y vuelve a intentarlo.</p></div></main>;
  }
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces").select("name, slug").eq("id", membership.workspace_id).single();
  if (workspaceError || !workspace) {
    return <main className="min-h-screen bg-[#09090f] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="text-lg font-semibold">No pudimos cargar el espacio</h1><p className="mt-2 text-sm text-zinc-400">La información del espacio no está disponible en este momento.</p></div></main>;
  }

  return (
    <div className="min-h-screen bg-[#09090f] text-zinc-100 lg:grid lg:grid-cols-[260px_minmax(0,1fr)]">
      <aside className="relative border-b border-white/[.07] bg-[#0d0d15] px-4 py-4 lg:flex lg:min-h-screen lg:flex-col lg:border-b-0 lg:border-r lg:px-5 lg:py-7">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[radial-gradient(ellipse_at_top,rgba(139,92,246,.13),transparent_70%)]" />
        <Link href="/app" className="relative flex items-center gap-3 px-2">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 text-sm font-black text-white shadow-lg shadow-violet-950/40">M</span>
          <span><span className="block text-sm font-bold tracking-[.18em]">MOWBOT</span><span className="mt-0.5 block text-[10px] tracking-[.16em] text-zinc-500">BUSINESS OS</span></span>
        </Link>
        <div className="relative mt-7 rounded-2xl border border-white/[.08] bg-white/[.035] p-3.5">
          <p className="text-[10px] uppercase tracking-[.16em] text-zinc-500">Espacio activo</p>
          <p className="mt-1.5 truncate text-sm font-semibold">{workspace.name}</p>
          <p className="mt-1 truncate font-mono text-[10px] text-zinc-500">{workspace.slug}</p>
        </div>
        <div className="relative mt-7"><p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-[.18em] text-zinc-600">Workspace</p><AppNavigation /></div>
        <div className="relative mt-6 rounded-2xl border border-violet-400/15 bg-violet-400/[.055] p-4 lg:mt-auto">
          <div className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-violet-300" /><p className="text-xs font-semibold text-violet-100">Centro de operaciones</p></div>
          <p className="mt-2 text-[11px] leading-5 text-zinc-400">Tu negocio, tus canales y tu equipo en un solo lugar.</p>
        </div>
        <div className="relative mt-5 flex items-center justify-between border-t border-white/[.07] pt-4">
          <div><p className="text-xs font-medium text-zinc-300">Tu acceso</p><p className="mt-1 text-[11px] capitalize text-zinc-500">{membership.role}</p></div>
          <form action={signOut}><button type="submit" className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-400 transition hover:border-white/20 hover:bg-white/[.04] hover:text-white">Cerrar sesión</button></form>
        </div>
      </aside>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-14 items-center justify-between border-b border-white/[.07] bg-[#09090f]/85 px-5 backdrop-blur-xl sm:px-8">
          <p className="truncate text-xs text-zinc-500">Panel de control <span className="mx-2 text-zinc-700">/</span> <span className="text-zinc-300">{workspace.name}</span></p>
          <span className="ml-4 flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/15 bg-emerald-400/[.05] px-3 py-1.5 text-[10px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Sesión activa</span>
        </header>
        <div className="px-4 py-6 sm:px-8 sm:py-9">{children}</div>
      </div>
    </div>
  );
}
