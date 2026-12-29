"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { completePasswordReset } from "./actions";

export default function ResetPasswordForm() {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy || complete) return;

    if (password.length < 8 || password.length > 128) {
      setMessage("La contraseña debe tener entre 8 y 128 caracteres.");
      return;
    }
    if (password !== confirmation) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    setBusy(true);
    setMessage("");
    try {
      const result = await completePasswordReset(password);
      setMessage(result.message);
      setComplete(result.ok);
    } catch {
      setMessage("No se pudo actualizar la contraseña. Solicita un enlace nuevo e inténtalo otra vez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="grid min-h-screen place-items-center bg-[#030712] px-5 py-10 text-white">
      <section className="w-full max-w-md rounded-3xl border border-cyan-300/20 bg-[#091324] p-7 shadow-2xl sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-cyan-300">MowBot · Seguridad</p>
        <h1 className="mt-5 text-2xl font-black">Crear nueva contraseña</h1>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          Elige una contraseña nueva para proteger el acceso a tu espacio.
        </p>

        {complete ? (
          <div className="mt-6 space-y-4">
            <p role="status" className="rounded-xl border border-emerald-400/25 bg-emerald-400/10 p-4 text-sm text-emerald-200">
              {message}
            </p>
            <Link href="/login" className="inline-flex w-full justify-center rounded-xl bg-cyan-300 px-4 py-3 text-sm font-bold text-[#041522]">
              Volver al inicio de sesión
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <label className="block text-xs font-semibold text-slate-300">
              Nueva contraseña
              <input
                required
                type="password"
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050b18] px-4 py-3 text-sm text-white outline-none focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
              />
            </label>
            <label className="block text-xs font-semibold text-slate-300">
              Confirmar contraseña
              <input
                required
                type="password"
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
                className="mt-2 w-full rounded-xl border border-white/15 bg-[#050b18] px-4 py-3 text-sm text-white outline-none focus:border-cyan-300 focus:ring-4 focus:ring-cyan-300/10"
              />
            </label>
            {message && <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-400/10 p-3 text-xs leading-5 text-rose-200">{message}</p>}
            <button
              type="submit"
              disabled={busy}
              className="w-full rounded-xl bg-cyan-300 px-4 py-3 text-sm font-black text-[#041522] transition hover:bg-cyan-200 disabled:cursor-wait disabled:opacity-50"
            >
              {busy ? "Actualizando..." : "Actualizar contraseña"}
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
