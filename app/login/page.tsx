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
        email, password,
        options: { emailRedirectTo: `${window.location.origin}/auth/callback` },
      });
      if (error) throw error;
      setMessage("Cuenta creada. Revisa tu correo para confirmar la dirección antes de iniciar sesión.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo crear la cuenta.");
    } finally {
      setBusy(false);
    }
  }

  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return (
    <main className="relative grid min-h-screen overflow-hidden bg-[#09090f] px-5 py-10 text-zinc-100 lg:grid-cols-2 lg:px-0 lg:py-0">
      <div className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-violet-600/[.12] blur-3xl" />
      <section className="relative mx-auto flex w-full max-w-md flex-col justify-center lg:mx-auto lg:max-w-lg lg:px-10 xl:px-16">
        <Link href="/" className="inline-flex w-fit items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-400 to-indigo-600 text-sm font-black shadow-lg shadow-violet-950/40">M</span>
          <span><span className="block text-sm font-bold tracking-[.18em]">MOWBOT</span><span className="mt-0.5 block text-[9px] tracking-[.2em] text-zinc-500">BUSINESS OS</span></span>
        </Link>
        <div className="mt-12">
          <p className="text-[10px] font-semibold tracking-[.22em] text-violet-300">TU ESPACIO DE TRABAJO</p>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Todo tu negocio,<br /><span className="text-zinc-400">en un solo lugar.</span></h1>
          <p className="mt-4 max-w-sm text-sm leading-6 text-zinc-400">Accede a tus herramientas de gestión, organiza la información de tu empresa y prepara tus canales de atención.</p>
        </div>

        {!configured ? (
          <div className="mt-9 rounded-2xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-sm leading-6 text-amber-200">La autenticación todavía no está configurada. Añade la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.</div>
        ) : (
          <form onSubmit={signIn} className="mt-9 space-y-4 rounded-2xl border border-white/[.09] bg-[#11111b]/90 p-5 shadow-2xl shadow-black/20 backdrop-blur sm:p-6">
            <div className="mb-2"><h2 className="text-base font-semibold">Bienvenido de nuevo</h2><p className="mt-1 text-xs text-zinc-500">Ingresa tus credenciales para continuar.</p></div>
            <label className="block text-xs font-medium text-zinc-400">Correo electrónico
              <input required type="email" autoComplete="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nombre@empresa.com" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10" />
            </label>
            <label className="block text-xs font-medium text-zinc-400">Contraseña
              <input required type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} placeholder="Tu contraseña" className="mt-2 w-full rounded-xl border border-white/10 bg-black/20 px-3.5 py-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-400/10" />
            </label>
            {message && <p role="status" aria-live="polite" className="rounded-lg border border-violet-300/15 bg-violet-300/[.06] p-3 text-xs leading-5 text-violet-100">{message}</p>}
            <button disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-violet-500 to-indigo-500 px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-50">{busy ? "Procesando..." : "Iniciar sesión"}</button>
            <button type="button" disabled={busy || password.length < 8 || !email} onClick={signUp} className="w-full rounded-xl border border-white/10 px-4 py-3 text-sm font-medium text-zinc-300 transition hover:bg-white/[.04] disabled:cursor-not-allowed disabled:opacity-40">Crear cuenta</button>
            <p className="pt-1 text-center text-[10px] leading-5 text-zinc-600">Al crear una cuenta, recibirás un correo para confirmar tu dirección.</p>
          </form>
        )}
        <p className="mt-6 text-center text-[10px] text-zinc-600">Acceso seguro a tu espacio de trabajo.</p>
      </section>

      <aside className="relative hidden overflow-hidden border-l border-white/[.06] bg-[#0d0d15] p-12 lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_70%_35%,rgba(124,92,230,.2),transparent_48%)]" />
        <div className="relative flex justify-end"><span className="rounded-full border border-white/10 bg-white/[.025] px-3 py-1.5 text-[10px] tracking-wide text-zinc-500">BUSINESS MANAGEMENT PLATFORM</span></div>
        <div className="relative mx-auto w-full max-w-lg">
          <div className="rounded-3xl border border-white/10 bg-[#141420]/90 p-7 shadow-2xl shadow-black/40">
            <div className="flex items-center justify-between"><div><p className="text-[9px] tracking-[.2em] text-violet-300">WORKSPACE OVERVIEW</p><p className="mt-2 text-lg font-semibold">Operaciones</p></div><span className="rounded-full border border-emerald-400/15 bg-emerald-400/[.06] px-3 py-1.5 text-[10px] text-emerald-200">Espacio privado</span></div>
            <div className="mt-7 grid grid-cols-2 gap-3"><div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><span className="text-lg text-violet-200">▤</span><p className="mt-4 text-xs font-medium">Conocimiento</p><p className="mt-1 text-[10px] text-zinc-500">Información centralizada</p></div><div className="rounded-2xl border border-white/[.07] bg-white/[.025] p-4"><span className="text-lg text-violet-200">◉</span><p className="mt-4 text-xs font-medium">Canales</p><p className="mt-1 text-[10px] text-zinc-500">Atención conectada</p></div><div className="col-span-2 rounded-2xl border border-violet-300/15 bg-violet-300/[.055] p-4"><p className="text-[9px] tracking-[.16em] text-violet-200">DISEÑADO PARA CRECER</p><p className="mt-2 text-sm font-medium">Una plataforma modular para tu operación.</p><p className="mt-1 text-xs leading-5 text-zinc-500">Activa cada herramienta cuando esté configurada y lista para trabajar.</p></div></div>
          </div>
          <p className="mt-5 text-center text-[10px] text-zinc-600">Una vista clara. Datos reales. Control de tu operación.</p>
        </div>
        <p className="relative text-[10px] text-zinc-600">MOWBOT · BUSINESS OS</p>
      </aside>
    </main>
  );
}
