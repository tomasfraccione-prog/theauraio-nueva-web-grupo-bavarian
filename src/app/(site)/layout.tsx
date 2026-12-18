import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { waLink } from "@/lib/format";
import { WhatsAppIcon } from "@/components/icons";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
<a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
          Saltar al contenido
        </a>
        <div className="bg-bavarian text-center text-[12px] font-semibold text-white/90">
          <p className="wrap py-2">Prototipo para revisión · El stock, los precios y el WhatsApp son de ejemplo</p>
        </div>
        <Header />
        <div className="bg-black">
          <main id="contenido" className="overflow-hidden rounded-t-[28px] rounded-b-[28px] bg-off-white md:rounded-t-[48px] md:rounded-b-[64px]">
            {children}
          </main>
        </div>
        <Footer />
        <a
          href={waLink("Hola, quiero hacer una consulta.")}
          target="_blank"
          rel="noopener"
          aria-label="Escribinos por WhatsApp"
          className="fixed bottom-5 right-5 z-40 flex h-12 items-center gap-2 rounded-full bg-whatsapp px-3.5 text-[#0b2e17] shadow-[0_10px_30px_rgba(0,0,0,0.25)] transition hover:scale-[1.03] md:bottom-8 md:right-8 md:h-14 md:px-5"
        >
          <WhatsAppIcon size={24} />
          <span className="hidden text-[15px] font-bold md:inline">WhatsApp</span>
        </a>
    </>
  );
}
