"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [busy, setBusy] = useState(false);

  function notify(text: string, type: "success" | "error" = "success") {
    setMessage(text);
    setMessageType(type);
  }

  async function signIn() {
    setMessage("");
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (error) throw error;
      window.location.assign("/app");
    } catch (error) {
      const raw = error instanceof Error ? error.message : "";
      const friendly = /invalid login credentials/i.test(raw)
        ? "El correo o la contraseña no son correctos. Comprueba tus datos e inténtalo de nuevo."
        : /email not confirmed/i.test(raw)
          ? "Primero confirma tu correo desde el enlace que te enviamos."
          : raw || "No se pudo iniciar sesión. Inténtalo de nuevo.";
      notify(friendly, "error");
    } finally {
      setBusy(false);
    }
  }

  async function signUp() {
    if (password.length < 8) {
      notify("La contraseña debe tener al menos 8 caracteres.", "error");
      return;
    }
    setMessage("");
    setBusy(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          emailRedirectTo: `${window.location.origin}/auth/callback?next=/app`,
        },
      });
      if (error) throw error;
      if (data.session) {
        window.location.assign("/app");
        return;
      }
      notify("¡Registro recibido! Revisa tu correo y confirma la dirección para activar tu cuenta.");
    } catch (error) {
      const raw = error instanceof Error ? error.message : "";
      const friendly = /password should be at least|weak password/i.test(raw)
        ? "Elige una contraseña de al menos 8 caracteres."
        : /already registered|user already registered/i.test(raw)
          ? "Ese correo ya tiene una cuenta. Prueba iniciar sesión o recuperar tu contraseña."
          : raw || "No se pudo crear la cuenta. Revisa tus datos e inténtalo otra vez.";
      notify(friendly, "error");
    } finally {
      setBusy(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    if (mode === "register") await signUp();
    else await signIn();
  }

  async function resetPassword() {
    if (!email.trim()) {
      notify("Escribe tu correo electrónico para enviarte el enlace de recuperación.", "error");
      return;
    }
    setMessage("");
    setBusy(true);
    try {
      const supabase = createClient();
      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=/login`,
      });
      if (error) throw error;
      notify("Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "No se pudo enviar el enlace.", "error");
    } finally {
      setBusy(false);
    }
  }

  const configured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );

  return (
    <main id="contenido-acceso" className="relative min-h-screen overflow-hidden bg-[#050b18] text-zinc-100">
      <div aria-hidden="true" className="pointer-events-none absolute -left-48 -top-48 h-[38rem] w-[38rem] rounded-full bg-cyan-500/[.13] blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-64 right-[-8rem] h-[38rem] w-[38rem] rounded-full bg-blue-600/[.16] blur-[120px]" />

      <header className="relative z-20 mx-auto flex w-full max-w-[1536px] items-center justify-between gap-5 border-b border-cyan-300/10 px-5 py-4 sm:px-8 lg:px-12">
        <Link href="/" aria-label="MowBot, ir al inicio" className="inline-flex shrink-0 rounded-lg focus-visible:outline-offset-4">
          <img src="/mowbot-logo.svg" alt="MowBot Business OS" className="h-10 w-auto sm:h-12" />
        </Link>
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 xl:flex">
          <Link href="/" className="text-sm font-semibold text-cyan-300">Inicio</Link>
          <Link href="/#funciones" className="text-sm text-blue-100/75 transition hover:text-white">Características</Link>
          <Link href="/#planes" className="text-sm text-blue-100/75 transition hover:text-white">Planes</Link>
          <Link href="/#soporte" className="text-sm text-blue-100/75 transition hover:text-white">Soporte</Link>
          <Link href="/#contacto" className="text-sm text-blue-100/75 transition hover:text-white">Contacto</Link>
        </nav>
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button type="button" onClick={() => { setMode("login"); setMessage(""); }} className="rounded-full border border-cyan-300/55 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-cyan-300/10 sm:px-6">Iniciar sesión</button>
          <button type="button" onClick={() => { setMode("register"); setMessage(""); }} className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-bold text-[#03172c] shadow-[0_8px_25px_rgba(0,190,255,.2)] transition hover:brightness-110 sm:px-6">Crear cuenta</button>
        </div>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1536px] items-stretch gap-5 px-4 pb-8 pt-5 sm:px-7 lg:min-h-[calc(100vh-145px)] lg:grid-cols-[1.58fr_.96fr] lg:gap-5 lg:px-10 lg:pb-8">
        <section className="relative flex min-h-[690px] flex-col overflow-hidden rounded-[1.65rem] border border-cyan-300/35 bg-gradient-to-br from-[#06345d] via-[#061a38] to-[#03132c] px-7 py-8 shadow-[0_25px_90px_rgba(0,105,220,.2)] sm:px-10 sm:py-10 lg:px-11 lg:py-9">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-[26rem] w-[26rem] rounded-full bg-blue-600/25 blur-[90px]" />
          <div className="relative z-10 flex items-center gap-4">
            <img src="/mowbot-logo.svg" alt="" className="h-[4.2rem] w-auto sm:h-[5.4rem]" />
            <div><p className="text-3xl font-black tracking-tight text-white sm:text-4xl">MowBot</p><p className="text-sm tracking-[.22em] text-blue-100/80 sm:text-base">Business OS</p></div>
          </div>
          <div className="relative z-10 mt-7 max-w-[420px]">
            <h1 className="text-4xl font-black italic leading-[1.04] tracking-[-.045em] text-white sm:text-[3.25rem]">Tu negocio<br/>más inteligente<br/><span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">con IA</span></h1>
            <div className="mt-2 h-1.5 w-36 -rotate-6 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 shadow-[0_0_18px_rgba(0,210,255,.65)]" />
            <p className="mt-6 max-w-[340px] text-sm leading-6 text-blue-50/85 sm:text-base">Automatiza, vende y crece con el poder de un asistente virtual en WhatsApp, redes y mucho más.</p>
          </div>
          <div className="relative z-10 mt-6 grid max-w-[320px] gap-3">
            {[
              ["⚡", "Vendedor con IA", "Convierte más clientes"],
              ["▣", "Automatizaciones", "Trabaja por ti 24/7"],
              ["▥", "Panel completo", "Controla tu negocio"],
              ["◉", "Soporte dedicado", "Siempre contigo"],
            ].map(([symbol, title, detail]) => (
              <div key={title} className="flex items-center gap-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl border border-cyan-300/25 bg-blue-500/20 text-xl text-cyan-300 shadow-[0_0_22px_rgba(0,190,255,.13)]">{symbol}</span>
                <div><p className="text-sm font-bold text-white">{title}</p><p className="text-xs text-blue-100/75">{detail}</p></div>
              </div>
            ))}
          </div>
          <div className="pointer-events-none absolute bottom-0 right-[-1.5rem] z-10 w-[68%] max-w-[560px] sm:right-[-.5rem] sm:w-[65%] lg:w-[67%]">
            <img src="/mowbot-otter.svg" alt="Nutria, mascota de MowBot" className="h-auto w-full drop-shadow-[0_22px_42px_rgba(0,195,255,.34)]" />
          </div>
          <div className="relative z-20 mt-auto flex max-w-[92%] items-center gap-3 rounded-full border border-cyan-300/40 bg-[#06345b]/90 px-4 py-3 shadow-[0_0_28px_rgba(0,190,255,.16)] backdrop-blur">
            <span className="text-lg">🚀</span><p className="text-xs font-semibold text-white sm:text-sm">Únete a miles de negocios que ya confían en MowBot</p><span className="ml-auto grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 text-lg text-[#03172c]">›</span>
          </div>
        </section>

        <section className="flex items-center justify-center py-2 lg:py-0">
          <div className="w-full max-w-[560px] rounded-[1.65rem] border border-white/15 bg-gradient-to-b from-[#0b1428]/95 to-[#071020]/95 p-6 shadow-[0_25px_80px_rgba(0,0,0,.42)] sm:p-10 backdrop-blur-xl sm:p-9">
            <div className="mb-7">
              <h2 className="text-center text-3xl font-bold tracking-tight text-white sm:text-[2.2rem]">
                {mode === "login" ? "Bienvenido de nuevo" : "Crea tu cuenta"}
              </h2>
              <p className="mt-3 text-center text-sm leading-6 text-blue-100/80">
                {mode === "login"
                  ? "Tu negocio sigue avanzando. Inicia sesión para continuar donde lo dejaste."
                  : "Crea tu espacio de trabajo y empieza a avanzar con MowBot."}
              </p>
            </div>

            <div className="mb-6 grid grid-cols-2 rounded-xl border border-white/10 bg-black/20 p-1">
              <button type="button" onClick={() => { setMode("login"); setMessage(""); }} aria-pressed={mode === "login"} className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition ${mode === "login" ? "bg-cyan-400 text-[#061321] shadow-lg shadow-cyan-950/30" : "text-zinc-400 hover:text-white"}`}>
                Iniciar sesión
              </button>
              <button type="button" onClick={() => { setMode("register"); setMessage(""); }} aria-pressed={mode === "register"} className={`rounded-lg px-3 py-2.5 text-xs font-semibold transition ${mode === "register" ? "bg-cyan-400 text-[#061321] shadow-lg shadow-cyan-950/30" : "text-zinc-400 hover:text-white"}`}>
                Crear cuenta
              </button>
            </div>

            {!configured ? (
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-sm leading-6 text-amber-200">
                La autenticación todavía no está configurada. Añade la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block text-xs font-medium text-zinc-300">
                  Correo electrónico
                  <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@empresa.com" className="mt-2.5 w-full rounded-xl border border-white/[.13] bg-[#070d19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/25 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/[.08]" />
                </label>
                <label className="block text-xs font-medium text-zinc-300">
                  Contraseña
                  <input required type="password" minLength={mode === "register" ? 8 : 1} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "register" ? "Crea una contraseña (mín. 8 caracteres)" : "Tu contraseña"} className="mt-2.5 w-full rounded-xl border border-white/[.13] bg-[#070d19] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/25 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/[.08]" />
                  {mode === "register" && <span className="mt-2 block text-[11px] text-zinc-500">Usa al menos 8 caracteres.</span>}
                </label>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button type="button" onClick={resetPassword} disabled={busy} className="text-xs font-medium text-cyan-300 transition hover:text-cyan-100 disabled:opacity-50">¿Olvidaste tu contraseña?</button>
                  </div>
                )}

                {message && (
                  <p role="status" aria-live="polite" className={`rounded-xl border p-3 text-xs leading-5 ${messageType === "error" ? "border-rose-400/20 bg-rose-400/[.07] text-rose-200" : "border-cyan-300/15 bg-cyan-300/[.06] text-cyan-100"}`}>
                    {message}
                  </p>
                )}

                <button type="submit" disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-600 px-4 py-3.5 text-sm font-bold text-[#061321] shadow-lg shadow-cyan-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55">
                  {busy ? "Procesando..." : mode === "login" ? "Iniciar sesión" : "Crear mi cuenta gratis"}
                </button>
                {mode === "register" ? (
                  <p className="text-center text-[11px] leading-5 text-zinc-500">Te enviaremos un correo para confirmar tu dirección y activar la cuenta.</p>
                ) : (
                  <p className="text-center text-[11px] leading-5 text-zinc-500">¿Todavía no tienes una cuenta? <button type="button" onClick={() => { setMode("register"); setMessage(""); }} className="font-semibold text-cyan-300 transition hover:text-cyan-100">Regístrate gratis</button></p>
                )}
              </form>
            )}

            <div className="mt-8 border-t border-white/[.07] pt-5">
              <p className="text-center text-[10px] leading-5 text-zinc-600">MowBot · Acceso seguro a tu espacio de trabajo</p>
            </div>
          </div>
        </section>
      </div>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-wrap items-center justify-between gap-3 border-t border-white/[.07] px-5 py-5 text-[10px] text-zinc-600 sm:px-10 lg:px-14">
        <span>© {new Date().getFullYear()} MowBot Business OS</span>
        <Link href="/" className="transition hover:text-cyan-200">Conoce la plataforma</Link>
      </footer>
    </main>
  );
}
