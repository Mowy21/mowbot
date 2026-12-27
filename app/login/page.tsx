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
    <main id="contenido-acceso" className="relative min-h-screen overflow-hidden bg-[#070b1b] text-white selection:bg-cyan-300/30">
      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-blue-600/20 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-[-8rem] h-[38rem] w-[38rem] rounded-full bg-cyan-500/10 blur-[140px]" />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1600px] items-stretch lg:grid-cols-[1.12fr_.88fr]">
        <section className="relative flex min-h-[680px] flex-col overflow-hidden px-6 pb-8 pt-9 sm:px-10 sm:pt-12 lg:min-h-screen lg:px-14 lg:pb-12 lg:pt-14 xl:px-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_60%,rgba(30,130,220,.20),transparent_48%),linear-gradient(145deg,rgba(20,35,78,.78),rgba(7,12,31,.2)_65%)]" />
          <div className="relative z-20">
            <Link href="/" aria-label="MowBot, ir al inicio" className="inline-flex items-center gap-2 rounded-full border border-cyan-200/30 bg-cyan-300/10 px-4 py-2 text-[11px] font-extrabold tracking-[.16em] text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,.10)] transition hover:bg-cyan-300/15">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-cyan-300/15 text-cyan-200"><Bot size={14}/></span>
              MOWBOT IA
            </Link>
            <h1 className="mt-8 max-w-[660px] text-[clamp(2.55rem,5vw,4.55rem)] font-black leading-[1.04] tracking-[-.055em]">
              Tu negocio responde,<br />
              incluso <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 bg-clip-text text-transparent">cuando descansas.</span>
            </h1>
            <p className="mt-5 max-w-[590px] text-base leading-7 text-blue-100/75 sm:text-lg sm:leading-8">
              Centraliza chats, organiza la atención y automatiza respuestas sin perder el toque humano.
            </p>
          </div>

          <div className="relative mx-auto mt-5 flex min-h-[420px] w-full max-w-[760px] flex-1 items-end justify-center sm:min-h-[480px] lg:mt-0 lg:min-h-[500px]">
            <div aria-hidden="true" className="absolute bottom-[4%] left-1/2 h-[74%] w-[78%] -translate-x-1/2 rounded-full bg-cyan-400/15 blur-[85px]" />
            <div aria-hidden="true" className="absolute bottom-[8%] left-1/2 h-[68%] w-[72%] -translate-x-1/2 rounded-full border border-cyan-200/15 shadow-[0_0_75px_rgba(34,211,238,.10),inset_0_0_55px_rgba(34,211,238,.04)]" />
            <div aria-hidden="true" className="absolute bottom-[15%] left-[13%] h-2 w-2 rounded-full bg-cyan-200 shadow-[0_0_18px_5px_rgba(34,211,238,.35)]" />
            <div aria-hidden="true" className="absolute right-[13%] top-[23%] h-1.5 w-1.5 rounded-full bg-blue-200 shadow-[0_0_16px_4px_rgba(96,165,250,.35)]" />

            <div className="absolute left-0 top-[20%] z-20 max-w-[190px] rounded-2xl rounded-br-sm border border-cyan-100/35 bg-[#101e3b]/90 px-4 py-3 shadow-[0_16px_42px_rgba(0,0,0,.38)] backdrop-blur-xl sm:left-[2%] sm:max-w-[230px] sm:px-5 sm:py-4">
              <p className="text-sm font-bold italic leading-5 text-white sm:text-base">Hola, ¿listo para vender más?</p>
              <span className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-cyan-100/30 bg-[#101e3b]"/>
            </div>

            <img
              src="/referencias/MowBot%20(1)-removebg.png"
              alt="Mowy, la mascota oficial de MowBot"
              className="relative z-10 h-auto max-h-[470px] w-[min(88%,510px)] object-contain drop-shadow-[0_30px_55px_rgba(0,0,0,.58)] sm:max-h-[560px] sm:w-[min(84%,570px)] lg:max-h-[610px] lg:w-[min(92%,640px)]"
            />

            <div className="absolute bottom-[8%] left-[1%] z-20 max-w-[190px] rounded-2xl rounded-tl-sm border border-cyan-100/30 bg-[#101d38]/95 px-4 py-3 shadow-[0_16px_42px_rgba(0,0,0,.38)] backdrop-blur-xl sm:bottom-[9%] sm:left-[4%] sm:max-w-[230px] sm:px-5 sm:py-4">
              <div className="flex items-center gap-2"><MessageCircle size={14} className="text-cyan-300"/><span className="text-[10px] font-bold uppercase tracking-wider text-cyan-200">MowBot te acompaña</span></div>
              <p className="mt-1.5 text-sm leading-5 text-blue-50 sm:text-base">Tus conversaciones, organizadas en un solo lugar.</p>
            </div>
          </div>

          <div className="relative z-20 mt-2 flex flex-wrap items-center gap-x-5 gap-y-2 text-[10px] font-medium text-blue-100/45 sm:text-xs">
            <span>Atención con contexto</span><span className="h-1 w-1 rounded-full bg-cyan-300/60"/><span>Automatizaciones configurables</span><span className="h-1 w-1 rounded-full bg-cyan-300/60"/><span>Tú mantienes el control</span>
          </div>
        </section>

        <section className="relative flex items-center justify-center border-t border-cyan-100/10 bg-[#080d1c]/75 px-4 py-10 sm:px-8 lg:min-h-screen lg:border-l lg:border-t-0 lg:px-10 xl:px-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(30,90,160,.14),transparent_62%)]"/>
          <div ref={authPanelRef} id="panel-acceso" className="relative z-10 w-full max-w-[500px] scroll-mt-[112px] rounded-[28px] border border-blue-100/15 bg-gradient-to-b from-[#18233e]/95 via-[#111b32]/95 to-[#0c1428]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,.52)] backdrop-blur-2xl sm:p-9 lg:p-10">
            <div className="mb-8">
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-[2.35rem]">
                {mode === "login" ? "Bienvenido de nuevo" : "Crea tu cuenta"}
              </h2>
              <p className="mt-3 text-center text-sm leading-6 text-blue-100/65">
                {mode === "login"
                  ? "Accede a tu espacio de trabajo y continúa con tu negocio."
                  : "Crea tu espacio de trabajo y empieza a avanzar con MowBot."}
              </p>
            </div>

            <div className="mb-7 grid grid-cols-2 rounded-xl border border-white/10 bg-[#080f21]/90 p-1">
              <button type="button" onClick={() => { setMode("login"); setMessage(""); }} aria-pressed={mode === "login"} className={`rounded-lg px-3 py-3 text-xs font-bold transition ${mode === "login" ? "bg-gradient-to-r from-cyan-200 to-sky-300 text-[#071629] shadow-lg shadow-cyan-950/30" : "text-slate-400 hover:text-white"}`}>
                Iniciar sesión
              </button>
              <button type="button" onClick={() => { setMode("register"); setMessage(""); }} aria-pressed={mode === "register"} className={`rounded-lg px-3 py-3 text-xs font-bold transition ${mode === "register" ? "bg-gradient-to-r from-cyan-200 to-sky-300 text-[#071629] shadow-lg shadow-cyan-950/30" : "text-slate-400 hover:text-white"}`}>
                Crear cuenta
              </button>
            </div>

            {!configured ? (
              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/[.06] p-4 text-sm leading-6 text-amber-200">
                La autenticación todavía no está configurada. Añade la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <label className="block text-xs font-semibold text-blue-100/85">
                  Correo electrónico
                  <input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} placeholder="nombre@empresa.com" className="mt-2.5 w-full rounded-xl border border-blue-100/15 bg-[#080f20] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-cyan-100/30 focus:border-cyan-300/75 focus:ring-4 focus:ring-cyan-300/[.10]" />
                </label>
                <label className="block text-xs font-semibold text-blue-100/85">
                  Contraseña
                  <input required type="password" minLength={mode === "register" ? 8 : 1} autoComplete={mode === "register" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} placeholder={mode === "register" ? "Crea una contraseña (mín. 8 caracteres)" : "Tu contraseña"} className="mt-2.5 w-full rounded-xl border border-blue-100/15 bg-[#080f20] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-cyan-100/30 focus:border-cyan-300/75 focus:ring-4 focus:ring-cyan-300/[.10]" />
                  {mode === "register" && <span className="mt-2 block text-[11px] text-slate-500">Usa al menos 8 caracteres.</span>}
                </label>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button type="button" onClick={resetPassword} disabled={busy} className="text-xs font-semibold text-cyan-300 transition hover:text-cyan-100 disabled:opacity-50">¿Olvidaste tu contraseña?</button>
                  </div>
                )}

                {message && (
                  <p role="status" aria-live="polite" className={`rounded-xl border p-3 text-xs leading-5 ${messageType === "error" ? "border-rose-400/20 bg-rose-400/[.07] text-rose-200" : "border-cyan-300/20 bg-cyan-300/[.07] text-cyan-100"}`}>
                    {message}
                  </p>
                )}

                <button type="submit" disabled={busy} className="w-full rounded-xl bg-gradient-to-r from-cyan-200 via-sky-300 to-blue-400 px-4 py-3.5 text-sm font-extrabold text-[#061321] shadow-lg shadow-cyan-950/30 transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55">
                  {busy ? "Procesando..." : mode === "login" ? "Iniciar sesión" : "Crear mi cuenta"}
                </button>
                {mode === "register" ? (
                  <p className="text-center text-[11px] leading-5 text-slate-500">Te enviaremos un correo para confirmar tu dirección y activar la cuenta.</p>
                ) : (
                  <p className="text-center text-[11px] leading-5 text-slate-500">¿Todavía no tienes una cuenta? <button type="button" onClick={() => { setMode("register"); setMessage(""); }} className="font-bold text-cyan-300 transition hover:text-cyan-100">Regístrate gratis</button></p>
                )}
              </form>
            )}

            <div className="mt-8 border-t border-blue-100/10 pt-5">
              <p className="text-center text-[10px] leading-5 text-slate-500">MowBot · Acceso seguro a tu espacio de trabajo</p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
