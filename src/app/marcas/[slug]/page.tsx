import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import VehicleCard from "@/components/VehicleCard";
import { BRANCHES, BRANDS, getBrand } from "@/lib/catalog";
import { waLink } from "@/lib/format";
import { getVehicles } from "@/lib/vehicles";

export function generateStaticParams() {
  return BRANDS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const b = getBrand((await params).slug);
  return b ? { title: `${b.dealerName} · 0 km y usados` } : {};
}

export default async function BrandPage({ params }: { params: Promise<{ slug: string }> }) {
  const b = getBrand((await params).slug);
  if (!b) notFound();
  const stock = await getVehicles({ marca: [b.slug] });
  const nuevos = stock.filter((v) => v.condition === "0km");
  const usados = stock.filter((v) => v.condition === "usado");
  const branches = BRANCHES.filter((x) => x.brandSlug === b.slug);

  return (
    <>
      <section className="relative overflow-hidden bg-navy text-white">
        {b.heroImage && <Image src={b.heroImage} alt={`Showroom de ${b.dealerName}`} fill priority sizes="100vw" className="object-cover opacity-60" />}
        <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" />
        <div className="wrap relative flex min-h-[420px] flex-col justify-end py-12 md:min-h-[520px] md:py-16">
          <nav aria-label="Ruta" className="text-[13px] text-white/70">
            <Link href="/" className="hover:text-white">Inicio</Link> <span aria-hidden>/</span> <span className="text-white">{b.name}</span>
          </nav>
          <Image src={b.logo} alt="" width={400} height={200} priority className="mt-6 h-20 w-40 rounded-[14px] object-cover shadow-lg md:h-24 md:w-48" />
          <h1 className="t-display mt-5">{b.dealerName}</h1>
          <p className="t-body-l mt-3 max-w-[560px] text-white/85">{b.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#modelos" className="btn btn-light">Ver modelos</a>
            <a href={waLink(`Hola, quiero reservar una prueba de manejo en ${b.dealerName}.`)} target="_blank" rel="noopener" className="btn btn-outline-light">
              Reservá tu test drive
            </a>
          </div>
        </div>
      </section>

      <section className="border-b border-gray-line bg-white">
        <div className="wrap grid gap-6 py-8 md:grid-cols-3">
          {branches.map((x) => (
            <div key={x.id}>
              <p className="t-label text-[11px] text-gray-text">{x.kind === "postventa" ? "Postventa" : "Showroom"}</p>
              <p className="mt-1.5 font-bold">{x.street}</p>
              <p className="text-[14px] text-gray-text">{x.zone}{x.services ? ` · ${x.services.join(", ")}` : ""}</p>
            </div>
          ))}
          {b.instagram && (
            <div>
              <p className="t-label text-[11px] text-gray-text">Instagram</p>
              <a href={`https://instagram.com/${b.instagram}`} target="_blank" rel="noopener" className="mt-1.5 block font-bold underline underline-offset-4">@{b.instagram}</a>
            </div>
          )}
        </div>
      </section>

      <section id="modelos" className="scroll-mt-24">
        <div className="wrap py-14 md:py-20">
          <div className="flex items-end justify-between gap-4">
            <h2 className="t-h2">Línea 0 km</h2>
            {nuevos.length > 0 && <Link href={`/autos?condicion=0km&marca=${b.slug}`} className="text-[15px] font-semibold underline underline-offset-4">Filtrar</Link>}
          </div>
          {nuevos.length ? (
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {nuevos.map((v, i) => <VehicleCard key={v.id} v={v} priority={i < 2} />)}
            </div>
          ) : (
            <p className="mt-6 text-gray-text">Estamos cargando los modelos. Escribinos y te pasamos la línea completa.</p>
          )}

          {usados.length > 0 && (
            <>
              <h2 className="t-h2 mt-16">Usados {b.name}</h2>
              <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {usados.map((v) => <VehicleCard key={v.id} v={v} />)}
              </div>
            </>
          )}
        </div>
      </section>

      <section className="bg-white">
        <div className="wrap grid gap-10 py-14 md:py-20 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h2">Hablá con un asesor de {b.name}</h2>
            <p className="t-body-l mt-4 text-gray-text">Te contactamos para coordinar una visita al showroom o una prueba de manejo sin costo.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <LeadForm defaultBrand={b.slug} />
          </div>
        </div>
      </section>
    </>
  );
}
