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
      setMessage("Cuenta creada. Revisa tu correo para confirmar la dirección antes de iniciar sesión.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo crear la cuenta.");
    } finally {
      setBusy(false);
    }
  }

  async function resetPassword() {
    if (!email) {
      setMessage("Escribe tu correo electrónico y vuelve a seleccionar «¿Olvidaste tu contraseña?»."); 
      return;
    }
    setMessage("");
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/auth/callback?next=/login`,
      });
      if (error) throw error;
      setMessage("Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo enviar el enlace.");
    } finally {
      setBusy(false);
    }
  }

  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);

  return (
    <main id="contenido-acceso" className="relative min-h-screen overflow-hidden bg-[#080b12] text-zinc-100">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full bg-teal-400/[.10] blur-[110px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 right-[28%] h-[34rem] w-[34rem] rounded-full bg-blue-500/[.10] blur-[110px]" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-[1440px] lg:grid-cols-[1.08fr_.92fr]">
        <section className="flex flex-col justify-between px-6 pb-10 pt-8 sm:px-10 lg:px-14 lg:py-12 xl:px-20">
          <Link href="/" aria-label="MowBot, ir al inicio" className="inline-flex w-fit items-center rounded-lg focus-visible:outline-offset-4">
            <img src="/mowbot-logo.svg" alt="MowBot Business OS" className="h-12 w-auto sm:h-[3.35rem]" />
          </Link>

          <div className="mx-auto w-full max-w-xl py-14 lg:py-20">
            <p className="text-[10px] font-bold tracking-[.24em] text-teal-300 sm:text-xs">BIENVENIDO DE NUEVO</p>
            <h1 className="mt-5 max-w-xl text-[2.65rem] font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-5xl xl:text-[3.65rem]">
              Tu negocio sigue <span className="bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-400 bg-clip-text text-transparent">avanzando.</span>
            </h1>
            <p className="mt-6 max-w-lg text-sm leading-7 text-zinc-400 sm:text-base">
              Vuelve a tus conversaciones, tu vendedor con IA y las herramientas que ayudan a organizar y hacer crecer tu operación.
            </p>

            <div className="mt-12 grid grid-cols-3 gap-3 sm:gap-5">
              {[
                { step: "01", title: "Recibe", detail: "Una conversación", color: "text-teal-300" },
                { step: "02", title: "Responde", detail: "Tu vendedor con IA", color: "text-cyan-300" },
                { step: "03", title: "Avanza", detail: "Una oportunidad", color: "text-blue-300" },
              ].map((item) => (
                <div key={item.step} className="border-t border-white/10 pt-4">
                  <span className={`text-[10px] font-semibold tracking-[.18em] ${item.color}`}>{item.step}</span>
                  <p className="mt-3 text-sm font-semibold text-white sm:text-base">{item.title}</p>
                  <p className="mt-1 text-[10px] leading-5 text-zinc-500 sm:text-xs">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 flex items-center gap-3 rounded-2xl border border-white/[.07] bg-white/[.025] p-4 sm:p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-teal-300/15 bg-teal-300/[.07] text-lg text-teal-200">✳</div>
              <p className="text-xs leading-6 text-zinc-400 sm:text-sm">Tu equipo, tus clientes y tus automatizaciones <span className="font-medium text-zinc-200">en un solo lugar.</span></p>
            </div>
          </div>

          <footer className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] text-zinc-600">
            <span>© {new Date().getFullYear()} MowBot</span>
            <span className="hidden text-zinc-800 sm:inline">·</span>
            <span>Business OS</span>
            <Link href="/" className="ml-auto transition hover:text-teal-200">Conoce MowBot</Link>
          </footer>
        </section>

        <section className="relative flex items-center justify-center border-t border-white/[.07] bg-[#0c101a]/80 px-5 py-12 sm:px-10 lg:border-l lg:border-t-0 lg:px-12 xl:px-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_45%,rgba(20,184,166,.075),transparent_58%)]" />
          <div className="relative w-full max-w-[430px]">
            <div className="mb-8">
              <p className="text-[10px] font-bold tracking-[.22em] text-teal-300">TU ESPACIO DE TRABAJO</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[1.8rem]">Inicia sesión</h2>
              <p className="mt-2 text-sm text-zinc-500">Entra a tu espacio de trabajo para continuar.</p>
            </div>

            {!configured ? (
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-sm leading-6 text-amber-200">
                La autenticación todavía no está configurada. Añade la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.
              </div>
            ) : (
              <form onSubmit={signIn} className="space-y-5">
                <label className="block text-xs font-medium text-zinc-300">
                  Correo electrónico
                  <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@empresa.com" className="mt-2.5 w-full rounded-xl border border-white/[.12] bg-[#090d15] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/20 focus:border-teal-300/70 focus:ring-4 focus:ring-teal-300/[.08]" />
                </label>
                <label className="block text-xs font-medium text-zinc-300">
                  Contraseña
                  <input required type="password" autoComplete="current-password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="Tu contraseña" className="mt-2.5 w-full rounded-xl border border-white/[.12] bg-[#090d15] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/20 focus:border-teal-300/70 focus:ring-4 focus:ring-teal-300/[.08]" />
                </label>

                <div className="flex justify-end">
                  <button type="button" onClick={resetPassword} disabled={busy} className="text-xs font-medium text-teal-300 transition hover:text-cyan-200 disabled:opacity-50">¿Olvidaste tu contraseña?</button>
                </div>

                {message && <p role="status" aria-live="polite" className="rounded-xl border border-teal-300/15 bg-teal-300/[.06] p-3 text-xs leading-5 text-teal-100">{message}</p>}

                <button disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-500 px-4 py-3.5 text-sm font-semibold text-[#071018] shadow-lg shadow-cyan-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-50">
                  {busy ? "Procesando..." : "Iniciar sesión"}
                </button>
                <div className="flex items-center gap-3 py-1">
                  <div className="h-px flex-1 bg-white/[.08]" />
                  <span className="text-[10px] text-zinc-600">¿Aún no tienes cuenta?</span>
                  <div className="h-px flex-1 bg-white/[.08]" />
                </div>
                <button type="button" disabled={busy || password.length < 8 || !email} onClick={signUp} className="w-full rounded-xl border border-white/[.13] bg-white/[.025] px-4 py-3.5 text-sm font-medium text-zinc-200 transition hover:border-teal-300/30 hover:bg-teal-300/[.04] disabled:cursor-not-allowed disabled:opacity-40">
                  Crea tu cuenta gratis
                </button>
                <p className="text-center text-[10px] leading-5 text-zinc-600">Al registrarte, recibirás un correo para confirmar tu dirección.</p>
              </form>
            )}

            <div className="mt-9 border-t border-white/[.07] pt-5">
              <p className="text-center text-[10px] leading-5 text-zinc-600">Tu espacio sigue listo donde lo dejaste.</p>
              <p className="mt-3 flex justify-center gap-5 text-[10px] text-zinc-600"><Link href="/" className="transition hover:text-teal-200">Privacidad</Link><Link href="/" className="transition hover:text-teal-200">Términos</Link><Link href="/" className="transition hover:text-teal-200">Ayuda</Link></p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
