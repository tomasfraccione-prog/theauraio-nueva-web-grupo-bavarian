import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { waLink } from "@/lib/format";

export const metadata: Metadata = {
  title: { default: "Grupo Bavarian · 0 km y usados en Puerto Madero", template: "%s · Grupo Bavarian" },
  description: "Honda, Hyundai, Jetour, GAC, Dongfeng y Geely en Puerto Madero y Retiro. Buscá tu próximo auto 0 km o usado.",
  robots: { index: false, follow: false }, // prototipo
};

export const viewport: Viewport = { themeColor: "#111111" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es-AR">
      <body className="min-h-screen">
        <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        <div className="bg-bavarian text-center text-[12px] font-semibold text-white/90">
          <p className="wrap py-2">Prototipo para revisión · El stock, los precios y el WhatsApp son de ejemplo</p>
        </div>
        <Header />
        <main id="contenido">{children}</main>
        <Footer />
        <a
          href={waLink("Hola, quiero hacer una consulta.")}
          target="_blank"
          rel="noopener"
          aria-label="Escribinos por WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg md:bottom-8 md:right-8"
        >
          <svg viewBox="0 0 24 24" width="28" height="28" fill="currentColor" aria-hidden>
            <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
