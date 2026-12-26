import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import KnowledgeEditor from "../knowledge-editor";

export const dynamic = "force-dynamic";

export default async function EditKnowledgePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!/^[0-9a-f-]{36}$/i.test(id)) notFound();
  const supabase = await createClient();
  const { data: authData, error: authError } = await supabase.auth.getClaims();
  const userId = authData?.claims?.sub;
  if (authError || !userId) redirect("/login");
  const { data: memberships, error: membershipError } = await supabase.from("workspace_members").select("workspace_id, role").eq("user_id", userId).limit(1);
  if (membershipError) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos validar tu acceso</h1></section>;
  const membership = memberships?.[0];
  if (!membership) redirect("/setup");
  if (!["owner", "admin"].includes(membership.role)) return <main className="mx-auto max-w-3xl rounded-2xl border border-white/[.08] bg-[#11111b] p-6"><h1 className="text-lg font-semibold">Acceso de solo lectura</h1><p className="mt-2 text-sm text-zinc-400">Tu rol no permite editar documentos.</p><Link href="/app/knowledge" className="mt-5 inline-flex text-xs text-violet-300">Volver a la base de conocimiento</Link></main>;
  const { data: source, error } = await supabase.from("knowledge_sources").select("id, title, category, content, status, version").eq("id", id).eq("workspace_id", membership.workspace_id).maybeSingle();
  if (error) return <section className="rounded-2xl border border-rose-400/20 bg-[#11111b] p-6"><h1 className="font-semibold">No pudimos cargar el documento</h1><p className="mt-2 text-sm text-zinc-400">Inténtalo nuevamente.</p></section>;
  if (!source) notFound();
  return <main className="mx-auto max-w-3xl"><Link href="/app/knowledge" className="text-xs text-violet-300 hover:text-violet-200">← Base de conocimiento</Link><header className="mt-6"><p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">GESTIÓN DE CONTENIDO</p><h1 className="mt-3 text-3xl font-semibold tracking-tight">Editar documento</h1><p className="mt-2 text-sm text-zinc-400">Actualiza la información de tu negocio sin perder su estado actual.</p></header><section className="mt-7 rounded-2xl border border-white/[.08] bg-[#11111b] p-5 sm:p-7"><KnowledgeEditor source={source}/></section></main>;
}
