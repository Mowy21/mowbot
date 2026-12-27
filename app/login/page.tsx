"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Bot, MessageCircle, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "register";

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState<"success" | "error">("success");
  const [busy, setBusy] = useState(false);
  const authPanelRef = useRef<HTMLDivElement>(null);

  function selectMode(nextMode: Mode) {
    setMode(nextMode);
    setMessage("");
    if (window.matchMedia("(max-width: 1023px)").matches) {
      requestAnimationFrame(() => {
        authPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }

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

      <header className="relative z-20 mx-auto flex w-full max-w-[1536px] items-center justify-between gap-2 border-b border-cyan-300/10 px-5 py-4 sm:px-8 lg:px-12">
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
          <button type="button" onClick={() => selectMode("login")} className="rounded-full border border-cyan-300/55 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-cyan-300/10 sm:px-6">Iniciar sesión</button>
          <button type="button" onClick={() => selectMode("register")} className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-xs font-bold text-[#03172c] shadow-[0_8px_25px_rgba(0,190,255,.2)] transition hover:brightness-110 sm:px-6">Crear cuenta</button>
        </div>
      </header>

      <div className="relative z-10 mx-auto grid w-full max-w-[1536px] items-stretch gap-5 px-4 pb-8 pt-5 sm:px-7 lg:min-h-[calc(100vh-145px)] lg:grid-cols-[1.58fr_.96fr] lg:gap-5 lg:px-10 lg:pb-8">
        <section className="relative flex min-h-[560px] flex-col overflow-hidden sm:min-h-[620px] lg:min-h-[690px] rounded-[1.65rem] border border-cyan-200/45 bg-gradient-to-br from-[#0b4773] via-[#092b50] to-[#061a36] px-7 py-8 shadow-[0_25px_90px_rgba(0,105,220,.2)] sm:px-10 sm:py-10 lg:px-11 lg:py-9">
          <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-[28rem] w-[28rem] rounded-full bg-cyan-400/20 blur-[90px]" />
          <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-[26rem] w-[26rem] rounded-full bg-blue-600/25 blur-[90px]" />
          <div className="relative z-10 grid flex-1 items-center gap-2 lg:grid-cols-[.95fr_1.05fr] lg:gap-0">
            <div className="relative z-20 mx-auto mt-2 w-full max-w-[390px]">
              <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-cyan-200/25 bg-cyan-300/10 px-3 py-2 text-[10px] font-bold uppercase tracking-[.12em] text-cyan-100"><Sparkles size={13}/> Tu negocio, en buenas manos</p>
              <h1 className="text-4xl font-black italic leading-[1.04] tracking-[-.045em] text-white sm:text-[3.25rem]">Más tiempo para<br/>hacer crecer<br/><span className="bg-gradient-to-r from-cyan-300 to-blue-400 bg-clip-text text-transparent">tu negocio.</span></h1>
              <div className="mt-3 h-1.5 w-36 -rotate-6 rounded-full bg-gradient-to-r from-cyan-300 to-blue-500 shadow-[0_0_18px_rgba(0,210,255,.65)]"/>
              <p className="mt-5 max-w-[340px] text-sm leading-6 text-blue-50/85 sm:text-base">Mientras tú te enfocas en lo importante, MowBot te ayuda a organizar conversaciones, responder con contexto y mantener tu operación conectada.</p>
              <div className="mt-6 grid max-w-[330px] gap-3">
                {[
                  ["⚡", "Atención con IA", "Respuestas basadas en tu negocio"],
                  ["▣", "Automatizaciones", "Procesos claros y conectados"],
                  ["◉", "Tú mantienes el control", "Activa cada canal a tu ritmo"],
                ].map(([symbol, title, detail]) => (
                  <div key={title} className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-2xl border border-cyan-300/25 bg-blue-500/20 text-lg text-cyan-300 shadow-[0_0_22px_rgba(0,190,255,.13)]">{symbol}</span>
                    <div><p className="text-sm font-bold text-white">{title}</p><p className="text-xs text-blue-100/75">{detail}</p></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative mx-auto flex min-h-[530px] w-full max-w-[430px] items-center justify-center sm:min-h-[625px] lg:min-h-[770px]">
              <div aria-hidden="true" className="absolute inset-x-[4%] top-[12%] aspect-square rounded-full bg-cyan-300/20 blur-[75px]"/>
              <div aria-hidden="true" className="absolute inset-x-[8%] top-[10%] aspect-square rounded-full border border-cyan-200/20"/>
              <div aria-hidden="true" className="absolute inset-x-[17%] top-[19%] aspect-square rounded-full border border-dashed border-blue-200/20"/>
              <img src="/referencias/MowBot%20(1)-removebg.png" alt="Mascota oficial de MowBot" className="relative z-10 h-auto max-h-[672px] w-full scale-[1.16] object-contain sm:max-h-[744px] lg:max-h-[816px] lg:scale-[1.24] drop-shadow-[0_28px_42px_rgba(0,0,0,.42)]"/>
              <div className="absolute right-[-1%] top-[12%] z-20 w-[138px] rounded-[25px] border border-cyan-200/35 bg-gradient-to-b from-[#172d46] to-[#061426] p-2 shadow-[0_18px_45px_rgba(0,0,0,.48)] sm:w-[155px]">
                <div className="overflow-hidden rounded-[19px] border border-white/10 bg-[#071321] p-2.5">
                  <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-slate-600"/>
                  <div className="flex items-center gap-1.5 border-b border-white/10 pb-2"><span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-300/15 text-cyan-200"><Bot size={13}/></span><div><p className="text-[8px] font-bold text-white">MowBot</p><p className="text-[7px] text-cyan-300">En línea</p></div></div>
                  <div className="mt-2 space-y-2">
                    <p className="max-w-[95%] rounded-lg rounded-tl-sm bg-[#12314a] p-2 text-[7px] leading-3.5 text-blue-50">¡Hola! 👋 ¿Listo para organizar mejor tu negocio?</p>
                    <p className="ml-auto max-w-[90%] rounded-lg rounded-tr-sm bg-cyan-400/20 p-2 text-[7px] leading-3.5 text-cyan-50">¡Vamos a crecer! 🚀</p>
                    <p className="max-w-[95%] rounded-lg rounded-tl-sm bg-[#12314a] p-2 text-[7px] leading-3.5 text-blue-50">Cuenta con nosotros. ✨</p>
                  </div>
                </div>
              </div>
              <div className="absolute bottom-[9%] left-[-1%] z-20 max-w-[190px] rounded-2xl border border-cyan-200/25 bg-[#09253d]/95 p-3 shadow-[0_15px_35px_rgba(0,0,0,.32)] backdrop-blur-xl">
                <div className="flex items-center gap-2 text-cyan-200"><MessageCircle size={15}/><span className="text-[9px] font-bold">Siempre conectado</span></div>
                <p className="mt-1.5 text-[9px] leading-4 text-slate-300">Conversaciones y tareas, en un mismo espacio.</p>
              </div>
              <div aria-label="Identificación de Mowy" className="pointer-events-none absolute left-1/2 top-[3%] lg:top-[10%] z-30 flex -translate-x-1/2 flex-col items-center">
                <span className="h-5 w-1 rounded-full bg-gradient-to-b from-cyan-100/80 to-cyan-400/70 shadow-[0_0_12px_rgba(34,211,238,.35)]"/>
                <div className="relative flex min-w-[154px] items-center justify-center gap-2 rounded-xl border border-cyan-100/55 bg-gradient-to-b from-[#1b4665] via-[#0d2b48] to-[#071a30] px-4 py-2 shadow-[0_10px_28px_rgba(0,0,0,.45),0_0_24px_rgba(34,211,238,.22)] ring-1 ring-white/10">
                  <span className="absolute left-2 top-1.5 h-1.5 w-1.5 rounded-full border border-cyan-100/60"/>
                  <span className="absolute right-2 top-1.5 h-1.5 w-1.5 rounded-full border border-cyan-100/60"/>
                  <span className="text-lg font-black italic leading-none tracking-wide text-white drop-shadow-[0_2px_8px_rgba(34,211,238,.45)]">Mowy</span>
                  <span className="h-5 w-px bg-cyan-200/35"/>
                  <span className="text-[7px] font-extrabold uppercase leading-[1.35] tracking-[.13em] text-cyan-100">Tu aliado<br/>digital</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="flex items-center justify-center py-2 lg:py-0">
          <div ref={authPanelRef} id="panel-acceso" className="w-full scroll-mt-[112px] max-w-[560px] rounded-[1.65rem] border border-cyan-100/20 bg-gradient-to-b from-[#10243b] to-[#09182b] p-5 shadow-[0_25px_80px_rgba(0,0,0,.42)] backdrop-blur-xl sm:p-8">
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
                  <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@empresa.com" className="mt-2.5 w-full rounded-xl border border-white/[.13] bg-[#030d1b] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-zinc-600 hover:border-white/25 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/[.08]" />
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
