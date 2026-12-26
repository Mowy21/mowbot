import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function WorkspacePage() {
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;

  if (authError || !userId) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("user_id", userId)
    .limit(1);

  if (membershipError) {
    return <main className="min-h-screen bg-[#09090f] p-8 text-zinc-100"><h1 className="text-xl font-semibold">No pudimos cargar tu espacio</h1><p className="mt-3 text-sm text-zinc-400">Revisa que las migraciones de Supabase estén aplicadas y que las políticas de acceso estén activas.</p></main>;
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .eq("id", membership.workspace_id)
    .single();

  if (workspaceError || !workspace) {
    return <main className="min-h-screen bg-[#09090f] p-8 text-zinc-100"><h1 className="text-xl font-semibold">No pudimos cargar tu negocio</h1><p className="mt-3 text-sm text-zinc-400">Comprueba la configuración de la base de datos antes de continuar.</p></main>;
  }

  const { data: profile } = await supabase
    .from("business_profiles")
    .select("business_name, category, description")
    .eq("workspace_id", workspace.id)
    .maybeSingle();

  return (
    <main className="min-h-screen bg-[#09090f] px-6 py-10 text-zinc-100">
      <div className="mx-auto max-w-4xl">
        <p className="text-xs font-semibold tracking-[.2em] text-violet-300">MOWBOT · BUSINESS OS</p>
        <div className="mt-8 flex flex-wrap items-start justify-between gap-4">
          <div><h1 className="text-3xl font-semibold">{profile?.business_name || workspace.name}</h1><p className="mt-2 text-sm text-zinc-400">Tu espacio de trabajo ya está vinculado a tu cuenta.</p></div>
          <div className="flex items-center gap-3">
            <span className="rounded-full border border-emerald-400/20 bg-emerald-400/[.06] px-3 py-1.5 text-xs text-emerald-300">{membership.role}</span>
            <Link href="/app/settings" className="rounded-lg border border-white/10 px-3 py-2 text-xs text-zinc-200 transition hover:border-violet-400/50 hover:text-white">Configurar negocio</Link>
          </div>
        </div>
        <section className="mt-8 rounded-2xl border border-white/10 bg-[#11111b] p-6">
          <h2 className="text-sm font-semibold">Espacio de trabajo</h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            <div><dt className="text-xs text-zinc-500">Nombre</dt><dd className="mt-1 text-sm">{workspace.name}</dd></div>
            <div><dt className="text-xs text-zinc-500">Identificador</dt><dd className="mt-1 text-sm">{workspace.slug}</dd></div>
            <div><dt className="text-xs text-zinc-500">Categoría</dt><dd className="mt-1 text-sm">{profile?.category || "Sin configurar"}</dd></div>
            <div><dt className="text-xs text-zinc-500">Descripción</dt><dd className="mt-1 text-sm">{profile?.description || "Sin configurar"}</dd></div>
          </dl>
        </section>
        <p className="mt-6 text-xs leading-6 text-zinc-500">Esta es la primera vista conectada a datos de tu espacio. Los módulos comerciales se conectarán gradualmente; todavía no se muestran conversaciones, pedidos ni automatizaciones ficticias.</p>
      </div>
    </main>
  );
}
