import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ÉLITE Sport Club — Gym & Padel & Yoga · Xalapa, Ver.",
  description:
    "El club deportivo más completo de Xalapa. Gym equipado, canchas de padel, clases de yoga y más. Primer mes gratis.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
