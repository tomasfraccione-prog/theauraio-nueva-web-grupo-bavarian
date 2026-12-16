import Image from "next/image";
import Link from "next/link";
import { BRANCHES, BRANDS, CATEGORIES, SITE } from "@/lib/catalog";
import { waLink } from "@/lib/format";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12 md:py-24">
        <div className="md:col-span-4">
          <Image src="/img/logo-blanco.webp" alt="Grupo Bavarian" width={112} height={57} className="h-auto w-[112px]" />
          <p className="mt-6 max-w-[320px] text-white/70">Grupo automotor en Buenos Aires. {SITE.years} de una misma familia en el rubro.</p>
          <a href={waLink("Hola, quiero hacer una consulta.")} target="_blank" rel="noopener" className="btn btn-outline-light mt-8 before:size-2 before:rounded-full before:bg-whatsapp before:content-['']">
            Escribinos por WhatsApp
          </a>
        </div>
        <div className="md:col-span-2">
          <p className="t-label text-white/50">Marcas</p>
          <ul className="mt-4 space-y-2.5">
            {BRANDS.map((b) => (
              <li key={b.slug}><Link href={`/marcas/${b.slug}`} className="text-white/85 hover:text-white">{b.dealerName}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-2">
          <p className="t-label text-white/50">Stock</p>
          <ul className="mt-4 space-y-2.5">
            <li><Link href="/autos?condicion=0km" className="text-white/85 hover:text-white">0 km</Link></li>
            <li><Link href="/autos?condicion=usado" className="text-white/85 hover:text-white">Usados</Link></li>
            {CATEGORIES.slice(0, 4).map((c) => (
              <li key={c.slug}><Link href={`/autos?categoria=${c.slug}`} className="text-white/85 hover:text-white">{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-4">
          <p className="t-label text-white/50">Showrooms</p>
          <ul className="mt-4 space-y-3 text-[14px]">
            {BRANCHES.filter((b) => !b.pending).map((b) => (
              <li key={b.id}>
                <span className="font-semibold">{b.name}</span>
                <span className="block text-white/60">{b.street} · {b.zone}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="wrap flex flex-col gap-2 py-6 text-[13px] text-white/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} Grupo Bavarian S.A.</p>
          <p>Imágenes de carácter ilustrativo. Stock, precios y financiación sujetos a disponibilidad y aprobación.</p>
        </div>
      </div>
    </footer>
  );
}
