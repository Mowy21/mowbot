"use client";

import { FormEvent, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Bot, KeyRound, Lock, Mail, ShieldCheck, Sparkles } from "lucide-react";
import { createClient } from "@/lib/supabase/client";

type Mode = "login" | "register";
type Scene = "acceso" | "flujos" | "soporte";

const SCENES: Record<Scene, { label: string; quote: string; src: string }> = {
  acceso: {
    label: "Acceso",
    quote: "Hola, ¿listo para vender más?",
    src: "/referencias/mowy-login.jpg",
  },
  flujos: {
    label: "Flujos",
    quote: "Respondo en segundos, 24/7.",
    src: "/referencias/mowy-portal.jpg",
  },
  soporte: {
    label: "Soporte",
    quote: "Tu equipo siempre al mando.",
    src: "/referencias/mowy-login-mini.jpg",
  },
};

export default function LoginPage() {
  const [mode, setMode] = useState<Mode>("login");
  const [scene, setScene] = useState<Scene>("acceso");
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
      const { error } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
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
        options: { emailRedirectTo: `${window.location.origin}/auth/callback?next=/app` },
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
        redirectTo: `${window.location.origin}/auth/callback?next=/reset-password&flow=recovery`,
      });
      if (error) throw error;
      notify("Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña.");
    } catch (error) {
      notify(error instanceof Error ? error.message : "No se pudo enviar el enlace.", "error");
    } finally {
      setBusy(false);
    }
  }

  const configured = Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY);
  const currentScene = SCENES[scene];

  return (
    <main id="contenido-acceso" className="relative min-h-screen overflow-x-clip bg-[#030712] text-white selection:bg-cyan-300/30">
      <style jsx global>{`
        @keyframes orbitSpin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        @keyframes portalHover { 0%, 100% { transform: translateY(0px); } 50% { transform: translateY(-8px); } }
        .orbit-ring { animation: orbitSpin 26s linear infinite; }
        .portal-hover { animation: portalHover 5s ease-in-out infinite; }
      `}</style>

      {/* Fondo orbital */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0">
        <div className="absolute left-1/2 top-1/2 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.16),rgba(139,92,246,0.08)_48%,transparent_72%)] blur-3xl" />
      </div>

      {/* Barra superior mínima */}
      <header className="relative z-20 mx-auto flex max-w-6xl items-center justify-between px-5 pt-6 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-cyan-300/25 bg-[#091528]/80 px-4 py-2 text-xs font-bold text-cyan-100 backdrop-blur-xl transition hover:border-cyan-300/55"
        >
          <ArrowLeft size={14} /> Volver a MowBot
        </Link>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-[11px] font-semibold text-slate-300">
          <ShieldCheck size={14} className="text-cyan-300" /> Portal seguro
        </span>
      </header>

      {/* Escena central */}
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 py-10 sm:px-8 lg:grid-cols-12 lg:py-14">
        {/* Portal holográfico de Mowy */}
        <section className="flex flex-col items-center text-center lg:col-span-6">
          <div className="relative flex h-72 w-72 items-center justify-center sm:h-80 sm:w-80">
            <div className="orbit-ring absolute inset-0 rounded-full border border-dashed border-cyan-300/40" />
            <div className="absolute inset-3 rounded-full bg-gradient-to-tr from-violet-500/20 via-cyan-400/15 to-transparent blur-xl" />
            <div className="portal-hover relative h-60 w-60 overflow-hidden rounded-full border-2 border-cyan-300/45 bg-[#071629] shadow-[0_0_60px_rgba(34,211,238,.28)] sm:h-68 sm:w-68">
              <img
                src={currentScene.src}
                alt={`Mowy en modo ${currentScene.label}`}
                onError={(e) => {
                  e.currentTarget.src = "/referencias/MowBot%20(1)-removebg.png";
                }}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <p className="mt-6 max-w-sm text-lg font-extrabold italic text-cyan-100">“{currentScene.quote}”</p>

          <div className="mt-4 flex gap-2" role="group" aria-label="Cambiar escena de Mowy">
            {(Object.keys(SCENES) as Scene[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setScene(key)}
                className={
                  scene === key
                    ? "rounded-full border border-cyan-300/60 bg-cyan-400/20 px-4 py-1.5 text-xs font-bold text-cyan-100 shadow-[0_0_18px_rgba(34,211,238,.25)]"
                    : "rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-semibold text-slate-400 hover:border-cyan-300/35 hover:text-white"
                }
              >
                {SCENES[key].label}
              </button>
            ))}
          </div>
        </section>

        {/* Cápsula de acceso */}
        <section className="lg:col-span-6">
          <div
            ref={authPanelRef}
            id="panel-acceso"
            className="mx-auto w-full max-w-md rounded-[32px] border border-cyan-300/25 bg-gradient-to-b from-[#0d1c35]/95 via-[#091324]/95 to-[#050b16]/95 p-6 shadow-[0_30px_90px_rgba(0,0,0,.65)] backdrop-blur-2xl sm:p-9"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-[.16em] text-cyan-300">
                <Sparkles size={14} /> MowBot OS
              </span>
              <div className="inline-flex rounded-xl border border-white/10 bg-[#050a14] p-1">
                <button
                  type="button"
                  onClick={() => selectMode("login")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === "login" ? "bg-cyan-300 text-[#041522]" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Entrar
                </button>
                <button
                  type="button"
                  onClick={() => selectMode("register")}
                  className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === "register" ? "bg-cyan-300 text-[#041522]" : "text-slate-400 hover:text-white"
                  }`}
                >
                  Crear
                </button>
              </div>
            </div>

            <h1 className="mt-6 text-3xl font-black tracking-tight text-white">
              {mode === "login" ? "Accede a tu espacio" : "Crea tu cuenta"}
            </h1>
            <p className="mt-1.5 text-sm text-slate-400">
              {mode === "login"
                ? "Centraliza chats y automatizaciones sin perder el toque humano."
                : "Registra tu correo y confirma el enlace para activar tu espacio."}
            </p>

            {!configured ? (
              <div className="mt-6 rounded-2xl border border-amber-400/25 bg-amber-400/10 p-4 text-sm text-amber-200">
                La autenticación todavía no está configurada. Añade la URL del proyecto Supabase y su clave pública en las variables de entorno de Cloudflare.
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div className="relative">
                  <Mail size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300/70" />
                  <input
                    required
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nombre@empresa.com"
                    className="w-full rounded-2xl border border-white/15 bg-[#050b18] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15"
                  />
                </div>

                <div className="relative">
                  <Lock size={16} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-cyan-300/70" />
                  <input
                    required
                    type="password"
                    minLength={mode === "register" ? 8 : 1}
                    autoComplete={mode === "register" ? "new-password" : "current-password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={mode === "register" ? "Contraseña (mín. 8 caracteres)" : "Tu contraseña"}
                    className="w-full rounded-2xl border border-white/15 bg-[#050b18] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/15"
                  />
                </div>

                {mode === "login" && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={resetPassword}
                      disabled={busy}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-200 transition hover:text-white disabled:opacity-50"
                    >
                      <KeyRound size={13} /> Recuperar contraseña
                    </button>
                  </div>
                )}

                {message && (
                  <p
                    role="status"
                    aria-live="polite"
                    className={`rounded-2xl border p-3.5 text-xs leading-5 ${
                      messageType === "error"
                        ? "border-rose-400/30 bg-rose-400/10 text-rose-200"
                        : "border-cyan-300/30 bg-cyan-300/10 text-cyan-100"
                    }`}
                  >
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={busy}
                  className="w-full rounded-2xl bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-300 px-4 py-3.5 text-sm font-black text-[#041522] shadow-[0_12px_35px_rgba(34,211,238,.28)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-55"
                >
                  {busy ? "Procesando..." : mode === "login" ? "Iniciar sesión" : "Crear mi cuenta"}
                </button>
              </form>
            )}

            <div className="mt-6 flex items-center justify-center gap-2 border-t border-white/10 pt-4 text-[11px] text-slate-400">
              <Bot size={14} className="text-cyan-300" />
              <span>MowBot · Soporte: MowBotOfficial@gmail.com</span>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
