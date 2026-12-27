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
  if (membershipError) return <main className="min-h-screen bg-[#061426] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#111824] p-6"><h1 className="text-lg font-semibold">No pudimos verificar tu espacio</h1><p className="mt-2 text-sm leading-6 text-zinc-400">No se pudo consultar tu membresía. Actualiza la página y vuelve a intentarlo.</p></div></main>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces").select("name, slug").eq("id", membership.workspace_id).single();
  if (workspaceError || !workspace) {
    return <main className="min-h-screen bg-[#061426] p-8 text-zinc-100"><div className="mx-auto max-w-xl rounded-2xl border border-rose-400/20 bg-[#111824] p-6"><h1 className="text-lg font-semibold">No pudimos cargar el espacio</h1><p className="mt-2 text-sm text-zinc-400">La información del espacio no está disponible en este momento.</p></div></main>;
  }

  return (
    <div className="min-h-screen text-zinc-100 lg:grid lg:grid-cols-[276px_minmax(0,1fr)]">
      <div className="relative min-h-[auto] border-b border-white/[.08] lg:sticky lg:top-0 lg:h-screen lg:min-h-screen">
        <AppNavigation
          workspaceName={workspace.name}
          role={membership.role}
          signOutAction={signOut}
        />
      </div>
      <div className="min-w-0">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-white/[.07] bg-[#080d15]/80 px-5 backdrop-blur-2xl sm:px-8">
          <div className="flex min-w-0 items-center gap-3"><span className="hidden h-7 w-1 rounded-full bg-gradient-to-b from-cyan-300 to-blue-500 sm:block" /><p className="truncate text-[11px] font-medium tracking-wide text-slate-500">PANEL DE CONTROL <span className="mx-2 text-slate-700">/</span> <span className="text-slate-200">{workspace.name}</span></p></div>
          <span className="ml-4 flex shrink-0 items-center gap-2 rounded-full border border-cyan-300/15 bg-cyan-300/[.055] px-3 py-1.5 text-[9px] font-semibold tracking-wide text-cyan-200"><span className="h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_9px_rgba(190,242,100,.75)]" /> SESIÓN ACTIVA</span>
        </header>
        <div className="px-4 py-7 sm:px-8 sm:py-10">{children}</div>
      </div>
    </div>
  );
}
