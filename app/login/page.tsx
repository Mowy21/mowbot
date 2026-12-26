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

      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-6 sm:px-10 lg:px-14">
        <Link href="/" aria-label="MowBot, ir al inicio" className="inline-flex rounded-lg focus-visible:outline-offset-4">
          <img src="/mowbot-logo.svg" alt="MowBot Business OS" className="h-10 w-auto sm:h-12" />
        </Link>
        <Link href="/" className="text-xs font-medium text-zinc-400 transition hover:text-cyan-200 sm:text-sm">Volver al inicio</Link>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 pb-14 pt-4 sm:px-10 lg:min-h-[calc(100vh-170px)] lg:grid-cols-[1.08fr_.92fr] lg:gap-14 lg:px-14 lg:pb-16">
        <section className="relative flex min-h-[470px] flex-col justify-center overflow-hidden rounded-[2rem] border border-cyan-300/15 bg-gradient-to-br from-[#07335a] via-[#082347] to-[#07142b] px-7 py-9 shadow-[0_30px_100px_rgba(0,0,0,.32)] sm:px-10 sm:py-12">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-cyan-400/15 blur-3xl" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
          <div className="relative z-10 max-w-[440px]">
            <p className="text-[10px] font-bold tracking-[.24em] text-cyan-200 sm:text-xs">MOWBOT · BUSINESS OS</p>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.08] tracking-[-.045em] text-white sm:text-5xl xl:text-[3.6rem]">
              Tu negocio,
              <br />
              <span className="bg-gradient-to-r from-teal-200 via-cyan-300 to-blue-400 bg-clip-text text-transparent">en movimiento.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-7 text-blue-100/75 sm:text-base">
              Conversaciones, automatizaciones y herramientas para que tu operación avance desde un solo lugar.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {[
                ["01", "Atiende mejor", "Centraliza tus conversaciones."],
                ["02", "Automatiza", "Deja que tu asistente te ayude."],
                ["03", "Organiza", "Ten el contexto a la mano."],
                ["04", "Crece", "Toma decisiones con claridad."],
              ].map(([number, title, detail]) => (
                <div key={number} className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur-sm">
                  <span className="text-[10px] font-bold tracking-[.18em] text-cyan-300">{number}</span>
                  <p className="mt-2 text-sm font-semibold text-white">{title}</p>
                  <p className="mt-1 text-xs leading-5 text-blue-100/60">{detail}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="pointer-events-none absolute -bottom-5 -right-8 w-[45%] max-w-[310px] opacity-95 sm:-bottom-8 sm:right-0 sm:w-[43%]">
            <img src="/mowbot-otter.svg" alt="Nutria mascota de MowBot" className="h-auto w-full drop-shadow-[0_18px_35px_rgba(0,195,255,.2)]" />
          </div>
          <div className="relative z-10 mt-10 flex items-center gap-3 sm:mt-12">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-200/20 bg-cyan-300/10 text-lg">✦</span>
            <p className="text-xs text-blue-100/70">Una plataforma. Más claridad para tu negocio.</p>
          </div>
        </section>

        <section className="flex items-center justify-center py-4 lg:py-10">
          <div className="w-full max-w-[440px] rounded-[2rem] border border-white/10 bg-[#0b1221]/90 p-6 shadow-[0_30px_100px_rgba(0,0,0,.38)] backdrop-blur-xl sm:p-9">
            <div className="mb-7">
              <p className="text-[10px] font-bold tracking-[.22em] text-cyan-300">TU ESPACIO DE TRABAJO</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-[1.9rem]">
                {mode === "login" ? "Bienvenido de nuevo" : "Crea tu cuenta"}
              </h2>
              <p className="mt-2 text-sm leading-6 text-zinc-400">
                {mode === "login"
                  ? "Inicia sesión y continúa donde lo dejaste."
                  : "Empieza a organizar tu negocio con MowBot."}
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

                <button type="submit" disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-teal-300 via-cyan-400 to-blue-500 px-4 py-3.5 text-sm font-bold text-[#061321] shadow-lg shadow-cyan-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55">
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
