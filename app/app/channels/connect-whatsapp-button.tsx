"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

declare global {
  interface Window {
    YCloudOnboarding?: {
      open: (options: {
        onboardingUrl: string;
        onStatus?: (result: { state?: string }) => void;
        onError?: (error: { code?: string }) => void;
        onClose?: () => void;
      }) => void;
    };
  }
}

export default function ConnectWhatsAppButton() {
  const router = useRouter();
  const [sdkReady, setSdkReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (window.YCloudOnboarding) {
      setSdkReady(true);
      return;
    }

    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://connect.ycloud.com/open/sdk/v1.js"]',
    );
    const script = existing ?? document.createElement("script");

    const handleLoad = () => setSdkReady(Boolean(window.YCloudOnboarding));
    const handleError = () => setMessage("No se pudo cargar el sistema de conexión de YCloud.");

    script.addEventListener("load", handleLoad);
    script.addEventListener("error", handleError);
    if (!existing) {
      script.src = "https://connect.ycloud.com/open/sdk/v1.js";
      script.async = true;
      document.body.appendChild(script);
    }

    return () => {
      script.removeEventListener("load", handleLoad);
      script.removeEventListener("error", handleError);
    };
  }, []);

  async function startConnection() {
    if (!sdkReady || !window.YCloudOnboarding || loading) return;

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/whatsapp/ycloud/onboarding-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });
      const data = (await response.json()) as {
        onboardingUrl?: string;
        error?: string;
      };

      if (!response.ok || !data.onboardingUrl) {
        throw new Error(data.error || "No se pudo iniciar la conexión.");
      }

      window.YCloudOnboarding.open({
        onboardingUrl: data.onboardingUrl,
        onStatus(result) {
          if (result.state === "CONNECTED") {
            setMessage("Autorización completada. Estamos esperando la confirmación segura de YCloud.");
            router.refresh();
          } else if (
            ["TERMINAL_FAILED", "FAILED_FINAL", "EXPIRED_OR_INVALID", "INVALID_ORIGIN"].includes(
              result.state ?? "",
            )
          ) {
            setMessage("YCloud no pudo completar la conexión. Revisa los datos e inténtalo nuevamente.");
            setLoading(false);
          } else {
            setMessage("Sigue las instrucciones de la ventana para terminar la conexión.");
          }
        },
        onError(error) {
          setMessage(
            error.code === "POPUP_BLOCKED"
              ? "El navegador bloqueó la ventana. Permite las ventanas emergentes e inténtalo otra vez."
              : "No se pudo abrir la ventana de YCloud.",
          );
          setLoading(false);
        },
        onClose() {
          setLoading(false);
        },
      });
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Ocurrió un error al iniciar la conexión.",
      );
      setLoading(false);
    }
  }

  return (
    <div className="mt-5">
      <button
        type="button"
        onClick={startConnection}
        disabled={!sdkReady || loading}
        className="inline-flex min-h-11 items-center justify-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {loading ? "Conectando..." : sdkReady ? "Conectar WhatsApp" : "Cargando conexión..."}
      </button>
      {message ? (
        <p role="status" className="mt-3 max-w-xl text-xs leading-5 text-zinc-300">
          {message}
        </p>
      ) : null}
      <p className="mt-3 text-[11px] leading-5 text-zinc-500">
        La conexión solo se marcará como activa cuando MowBot reciba y valide la confirmación de YCloud.
      </p>
    </div>
  );
}
