import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import BusinessProfileForm from "./business-profile-form";

export const dynamic = "force-dynamic";

export default async function BusinessSettingsPage() {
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
    return (
      <main className="min-h-screen bg-[#09090f] px-5 py-10 text-zinc-100">
        <div className="mx-auto max-w-3xl rounded-2xl border border-white/10 bg-[#11111b] p-6">
          <h1 className="text-xl font-semibold">No pudimos cargar tu espacio</h1>
          <p className="mt-3 text-sm leading-6 text-zinc-400">Actualiza la página. Si el problema continúa, revisa la conexión con Supabase.</p>
          <Link href="/app" className="mt-5 inline-block text-sm text-violet-300">Volver al panel</Link>
        </div>
      </main>
    );
  }

  const membership = memberships?.[0];
  if (!membership) redirect("/setup");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, slug")
    .eq("id", membership.workspace_id)
    .single();

  if (workspaceError || !workspace) {
    return <main className="min-h-screen bg-[#09090f] px-5 py-10 text-zinc-100"><p>No pudimos cargar el espacio de trabajo.</p></main>;
  }

  const { data: profile, error: profileError } = await supabase
    .from("business_profiles")
    .select("business_name, category, description, location, business_hours, timezone")
    .eq("workspace_id", workspace.id)
    .maybeSingle();

  if (profileError || !profile) {
    return <main className="min-h-screen bg-[#09090f] px-5 py-10 text-zinc-100"><p>No pudimos cargar el perfil del negocio. Vuelve al panel e inténtalo de nuevo.</p></main>;
  }

  const canEdit = membership.role === "owner" || membership.role === "admin";

  return (
    <main className="min-h-screen bg-[#09090f] px-5 py-8 text-zinc-100 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <Link href="/app" className="text-xs text-violet-300 transition hover:text-violet-200">← Volver al espacio</Link>
        <header className="mt-7">
          <p className="text-xs font-semibold tracking-[.2em] text-violet-300">MOWBOT · CONFIGURACIÓN</p>
          <h1 className="mt-4 text-3xl font-semibold">Perfil del negocio</h1>
          <p className="mt-2 text-sm leading-6 text-zinc-400">Administra la información principal de tu negocio. Estos datos servirán como base para configurar tus canales y asistentes.</p>
        </header>

        <section className="mt-8 rounded-2xl border border-white/10 bg-[#11111b] p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/[.06] pb-5">
            <div>
              <h2 className="text-sm font-semibold">{workspace.name}</h2>
              <p className="mt-1 text-xs text-zinc-500">Espacio · {workspace.slug}</p>
            </div>
            <span className="rounded-full border border-white/10 px-3 py-1.5 text-[11px] text-zinc-400">{membership.role}</span>
          </div>
          <BusinessProfileForm
            workspaceId={workspace.id}
            initialProfile={{
              business_name: profile.business_name,
              category: profile.category,
              description: profile.description,
              location: profile.location,
              business_hours: profile.business_hours,
              timezone: profile.timezone,
            }}
            canEdit={canEdit}
          />
        </section>
        <p className="mt-5 text-xs leading-6 text-zinc-500">Guardar este perfil no activa mensajes ni automatizaciones. Las integraciones se habilitarán cuando estén configuradas y verificadas.</p>
      </div>
    </main>
  );
}
