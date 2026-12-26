"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

function makeSlug(value: string) {
  return value.normalize("NFD").replace(/[\\u0300-\\u036f]/g, "")
    .toLowerCase().trim().replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "").slice(0, 60);
}

export default function SetupForm() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [customSlug, setCustomSlug] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  function updateName(value: string) {
    setName(value);
    if (!customSlug) setSlug(makeSlug(value));
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);

    try {
      const supabase = createClient();
      const { data, error } = await supabase.rpc("create_workspace", {
        p_name: name.trim(),
        p_slug: slug.trim(),
      });
      if (error) throw error;
      if (!data) throw new Error("Supabase no devolvió el identificador del espacio.");
      router.replace("/app");
      router.refresh();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo crear el espacio de trabajo.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#09090f] px-5 text-zinc-100">
      <section className="w-full max-w-lg rounded-2xl border border-white/10 bg-[#11111b] p-8">
        <p className="text-xs font-semibold tracking-[.2em] text-violet-300">MOWBOT · CONFIGURACIÓN INICIAL</p>
        <h1 className="mt-6 text-2xl font-semibold">Crea el espacio de tu negocio</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-400">Tu cuenta será propietaria del espacio. Podrás invitar a tu equipo cuando esté disponible la gestión de miembros.</p>
        <form onSubmit={submit} className="mt-7 space-y-5">
          <label className="block text-xs text-zinc-400">Nombre del negocio
            <input required minLength={1} maxLength={120} value={name} onChange={e => updateName(e.target.value)} placeholder="Ej. Mi tienda" className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60" />
          </label>
          <label className="block text-xs text-zinc-400">Identificador del espacio
            <input required minLength={3} maxLength={60} pattern="[a-z0-9][a-z0-9-]{1,58}[a-z0-9]" value={slug} onChange={e => {setCustomSlug(true);setSlug(makeSlug(e.target.value));}} className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60" />
            <span className="mt-2 block text-[10px] text-zinc-600">Solo letras minúsculas, números y guiones. Debe tener entre 3 y 60 caracteres.</span>
          </label>
          {message && <p role="alert" className="text-xs leading-5 text-rose-300">{message}</p>}
          <button disabled={busy} className="w-full rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Creando espacio..." : "Crear mi espacio"}</button>
        </form>
      </section>
    </main>
  );
}
