"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { Bot } from "lucide-react";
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
    <main id="contenido-acceso" className="relative min-h-screen overflow-hidden bg-[#060917] text-white selection:bg-cyan-300/30">
      <style jsx global>{`
        @keyframes loginFloat { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        @keyframes loginBubble { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-4px); } }
        .login-float { animation: loginFloat 5.6s ease-in-out infinite; }
        .login-bubble { animation: loginBubble 4.4s ease-in-out infinite; }
      `}</style>

      <div aria-hidden="true" className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-cyan-500/15 blur-[130px]" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 right-[-8rem] h-[38rem] w-[38rem] rounded-full bg-violet-600/15 blur-[140px]" />

      <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1600px] items-stretch lg:grid-cols-[1.12fr_.88fr]">
        <section className="relative flex min-h-[680px] flex-col overflow-hidden px-6 pb-8 pt-9 sm:px-10 sm:pt-12 lg:min-h-screen lg:px-14 lg:pb-12 lg:pt-14 xl:px-20">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_58%_60%,rgba(34,211,238,.18),transparent_48%),linear-gradient(145deg,rgba(14,34,68,.92),rgba(8,12,28,.45)_65%)]" />
          <div className="relative z-20">
            <Link
              href="/"
              aria-label="MowBot, ir al inicio"
              className="inline-flex items-center gap-2.5 rounded-full border border-cyan-300/35 bg-gradient-to-r from-cyan-400/15 to-violet-400/15 px-4 py-2 text-[11px] font-extrabold tracking-[.16em] text-blue-100 shadow-[0_0_28px_rgba(34,211,238,.18)] transition hover:border-cyan-300/60 hover:bg-cyan-300/15"
            >
              <img src="/referencias/mowy-login-mini.jpg" alt="" className="h-6 w-6 rounded-full object-cover" />
              MOWBOT IA
            </Link>
            <h1 className="mt-8 max-w-[660px] text-[clamp(2.55rem,5vw,4.55rem)] font-black leading-[1.04] tracking-[-.055em]">
              Tu negocio responde,<br />
              incluso{" "}
              <span className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text text-transparent">
                cuando descansas.
              </span>
            </h1>
            <p className="mt-5 max-w-[590px] text-base leading-7 text-blue-100/75 sm:text-lg sm:leading-8">
              Centraliza chats, automatiza respuestas y cierra ventas sin perder el toque humano.
            </p>
          </div>

          <div className="relative mx-auto mt-5 flex min-h-[420px] w-full max-w-[760px] flex-1 items-end justify-center sm:min-h-[480px] lg:mt-0 lg:min-h-[500px]">
            <div aria-hidden="true" className="absolute bottom-[4%] left-1/2 h-[74%] w-[78%] -translate-x-1/2 rounded-full bg-cyan-400/18 blur-[85px]" />
            <div aria-hidden="true" className="absolute bottom-[8%] left-1/2 h-[68%] w-[72%] -translate-x-1/2 rounded-full border border-cyan-200/20 shadow-[0_0_75px_rgba(34,211,238,.16),inset_0_0_55px_rgba(34,211,238,.06)]" />

            <div className="login-bubble absolute right-0 top-[20%] z-20 max-w-[195px] rounded-2xl rounded-br-sm border border-cyan-300/35 bg-[#0c1d34]/92 px-4 py-3 shadow-[0_16px_42px_rgba(34,211,238,.18)] backdrop-blur-xl sm:right-[2%] sm:max-w-[235px] sm:px-5 sm:py-4">
              <p className="text-sm font-bold italic leading-5 text-white sm:text-base">Hola, ¿listo para vender más?</p>
              <span className="absolute -bottom-1.5 right-7 h-3 w-3 rotate-45 border-b border-r border-cyan-300/30 bg-[#0c1d34]" />
            </div>

            <div className="login-float relative z-10 flex h-[340px] w-[340px] items-center justify-center overflow-hidden rounded-full border border-cyan-300/30 bg-[#071525] p-2 shadow-[0_30px_65px_rgba(34,211,238,.28)] sm:h-[390px] sm:w-[390px] lg:h-[410px] lg:w-[410px]">
              <img
                src="/referencias/mowy-login.jpg"
                alt="Mowy, la mascota oficial de MowBot"
                className="h-full w-full rounded-full object-cover"
              />
            </div>

            <div className="login-bubble absolute bottom-[13%] left-[2%] z-20 max-w-[195px] rounded-2xl rounded-tl-sm border border-cyan-300/30 bg-[#0c1d34]/95 px-4 py-3 shadow-[0_16px_42px_rgba(0,0,0,.4)] backdrop-blur-xl sm:left-[4%] sm:max-w-[235px] sm:px-5 sm:py-4">
              <p className="text-sm leading-5 text-blue-50 sm:text-base">Respondo en segundos, 24/7.</p>
              <span aria-hidden="true" className="absolute right-3 top-3 h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,.8)]" />
            </div>
          </div>
        </section>

        <section className="relative flex items-center justify-center border-t border-cyan-100/10 bg-[#060917]/95 px-4 py-10 sm:px-8 lg:min-h-screen lg:border-l lg:border-t-0 lg:px-10 xl:px-16">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(34,211,238,.14),transparent_62%)]" />
          <div
            ref={authPanelRef}
            id="panel-acceso"
            className="relative z-10 w-full max-w-[500px] scroll-mt-[112px] rounded-[28px] border border-cyan-300/20 bg-gradient-to-b from-[#13223b]/95 via-[#0d182d]/95 to-[#081120]/95 p-6 shadow-[0_28px_90px_rgba(0,0,0,.55)] backdrop-blur-2xl sm:p-9 lg:p-10"
          >
            <div className="mb-8 flex items-center justify-center gap-3">
              <img src="/referencias/mowy-login-mini.jpg" alt="" className="h-10 w-10 rounded-2xl border border-cyan-300/30 object-cover" />
              <h2 className="text-center text-3xl font-extrabold tracking-tight text-white sm:text-[2.2rem]">
                {mode === "login" ? "Bienvenido de nuevo" : "Crea tu cuenta"}
              </h2>
            </div>

            <div className="mb-7 grid grid-cols-2 rounded-xl border border-cyan-300/15 bg-[#060b19]/95 p-1">
              <button
                type="button"
                onClick={() => selectMode("login")}
                aria-pressed={mode === "login"}
                className={`rounded-lg px-3 py-2.5 text-xs font-bold transition duration-200 ${
                  mode === "login"
                    ? "bg-gradient-to-r from-cyan-300 to-sky-300 text-[#051824] shadow-lg shadow-cyan-950/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                Iniciar sesión
              </button>
              <button
                type="button"
                onClick={() => selectMode("register")}
                aria-pressed={mode === "register"}
                className={`rounded-lg px-3 py-2.5 text-xs font-bold transition duration-200 ${
                  mode === "register"
                    ? "bg-gradient-to-r from-cyan-300 to-sky-300 text-[#051824] shadow-lg shadow-cyan-950/30"
                    : "text-slate-400 hover:text-white"
                }`}
              >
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
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    placeholder="nombre@empresa.com"
                    className="mt-2.5 w-full rounded-xl border border-cyan-300/20 bg-[#050b18] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-cyan-300/40 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/[.14]"
                  />
                </label>
                <label className="block text-xs font-semibold text-blue-100/85">
                  Contraseña
                  <input
                    required
                    type="password"
                    minLength={mode === "register" ? 8 : 1}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    placeholder={mode === "register" ? "Crea una contraseña (mín. 8 caracteres)" : "Tu contraseña"}
                    className="mt-2.5 w-full rounded-xl border border-cyan-300/20 bg-[#050b18] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 hover:border-cyan-300/40 focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/[.14]"
                  />
                  {mode === "register" && <span className="mt-2 block text-[11px] text-slate-500">Usa al menos 8 caracteres.</span>}
                </label>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={resetPassword}
                      disabled={busy}
                      className="text-xs font-semibold text-cyan-200 transition hover:text-white disabled:opacity-50"
                    >
                      ¿Olvidaste tu contraseña?
                    </button>
                  </div>
                )}

                {message && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`rounded-xl border p-3 text-xs leading-5 ${
                      messageType === "error"
                        ? "border-rose-400/25 bg-rose-400/[.08] text-rose-200"
                        : "border-cyan-300/25 bg-cyan-300/[.08] text-cyan-100"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-xl bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-300 px-4 py-3.5 text-sm font-extrabold text-[#051824] shadow-lg shadow-cyan-950/35 transition duration-200 hover:brightness-110 disabled:cursor-wait disabled:opacity-55"
                >
                  {busy ? "Procesando..." : mode === "login" ? "Iniciar sesión" : "Crear mi cuenta"}
                </button>
                {mode === "register" ? (
                  <p className="text-center text-[11px] leading-5 text-slate-500">
                    Te enviaremos un correo para confirmar tu dirección y activar la cuenta.
                  </p>
                ) : (
                  <p className="text-center text-[11px] leading-5 text-slate-500">
                    ¿Todavía no tienes una cuenta?{" "}
                    <button
                      type="button"
                      onClick={() => selectMode("register")}
                      className="font-bold text-cyan-300 transition hover:text-cyan-100"
                    >
                      Regístrate gratis
                    </button>
                  </p>
                )}
              </form>
            )}

            <div className="mt-8 flex items-center justify-center gap-2 border-t border-cyan-300/10 pt-5 text-[10px] text-slate-500">
              <Bot size={13} className="text-cyan-300" />
              <span>MowBot · Acceso seguro a tu espacio de trabajo</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
