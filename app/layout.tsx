import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MOWBOT — Todo tu negocio, en un solo lugar",
  description: "Centraliza conversaciones, ventas y operaciones con MOWBOT.",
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
