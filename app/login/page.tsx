"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("");
    setBusy(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;
      window.location.assign("/app");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo iniciar sesión.");
    } finally {
      setBusy(false);
    }
  }

  async function signUp() {
    setMessage("");
    setBusy(true);

    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setMessage("Revisa tu correo para confirmar la cuenta. Después podrás iniciar sesión.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo crear la cuenta.");
    } finally {
      setBusy(false);
    }
  }

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  return (
    <main className="grid min-h-screen place-items-center bg-[#09090f] px-5 text-zinc-100">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#11111b] p-8">
        <Link href="/" className="text-xs tracking-[.2em] text-violet-300">MOWBOT · BUSINESS OS</Link>
        <h1 className="mt-7 text-2xl font-semibold">Accede a tu espacio</h1>
        <p className="mt-2 text-sm leading-6 text-zinc-400">Inicia sesión con el correo y contraseña de tu cuenta.</p>

        {!configured ? (
          <div className="mt-6 rounded-xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-sm leading-6 text-amber-200">
            La autenticación todavía no está configurada. Falta añadir la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.
          </div>
        ) : (
          <form onSubmit={signIn} className="mt-6 space-y-4">
            <label className="block text-xs text-zinc-400">Correo electrónico
              <input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60" />
            </label>
            <label className="block text-xs text-zinc-400">Contraseña
              <input required type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} className="mt-2 w-full rounded-lg border border-white/10 bg-black/20 px-3 py-3 text-sm text-zinc-100 outline-none focus:border-violet-400/60" />
            </label>
            {message && <p role="status" className="text-xs leading-5 text-violet-200">{message}</p>}
            <button disabled={busy} className="w-full rounded-lg bg-violet-500 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">{busy ? "Procesando..." : "Iniciar sesión"}</button>
            <button type="button" disabled={busy || password.length < 8 || !email} onClick={signUp} className="w-full rounded-lg border border-white/10 px-4 py-3 text-sm text-zinc-300 disabled:opacity-40">Crear cuenta</button>
          </form>
        )}
        <p className="mt-6 text-[11px] leading-5 text-zinc-600">La creación de cuenta está sujeta a la confirmación por correo configurada en Supabase. El acceso al panel y los permisos por negocio se activarán en la siguiente etapa.</p>
      </section>
    </main>
  );
}
