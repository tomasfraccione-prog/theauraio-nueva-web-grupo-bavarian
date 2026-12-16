import type { Metadata, Viewport } from "next";
import "@fontsource-variable/manrope";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { waLink } from "@/lib/format";
import { WhatsAppIcon } from "@/components/icons";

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
          className="fixed bottom-5 right-5 z-40 flex h-14 items-center gap-2.5 rounded-full bg-whatsapp px-4 text-[#0b2e17] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:scale-[1.03] md:bottom-8 md:right-8 md:h-16 md:px-6"
        >
          <WhatsAppIcon size={28} />
          <span className="hidden text-[16px] font-bold md:inline">WhatsApp</span>
        </a>
      </body>
    </html>
  );
}
