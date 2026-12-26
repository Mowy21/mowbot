import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "MowBot — Business OS para negocios conectados",
    template: "%s | MowBot",
  },
  description: "MowBot reúne conversaciones, conocimiento del negocio, asistentes y automatizaciones en un espacio de trabajo para gestionar tu operación con más contexto y control.",
  applicationName: "MowBot",
  icons: { icon: "/mowbot-icon.svg", shortcut: "/mowbot-icon.svg" },
  openGraph: {
    title: "MowBot — Tu negocio, más conectado",
    description: "Un centro de operaciones digital para organizar la atención, la información y los procesos de tu negocio.",
    siteName: "MowBot",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
