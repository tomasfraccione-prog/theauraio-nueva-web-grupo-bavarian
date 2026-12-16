import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Grupo Bavarian · 0 km y usados en Puerto Madero", template: "%s · Grupo Bavarian" },
  description: "Honda, Hyundai, Jetour, GAC, Dongfeng y Geely en Puerto Madero y Retiro. Buscá tu próximo auto 0 km o usado.",
  robots: { index: false, follow: false }, // prototipo
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
