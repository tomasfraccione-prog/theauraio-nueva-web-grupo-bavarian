import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import LeadForm from "@/components/LeadForm";
import VehicleCard from "@/components/VehicleCard";
import VehiclePhoto from "@/components/VehiclePhoto";
import { FUEL_LABEL, TRANSMISSION_LABEL, getBranch, getBrand, getCategory } from "@/lib/catalog";
import { formatKm, formatPrice, vehicleWaText, visitWaText, waLink } from "@/lib/format";
import { getAllVehicles, getSimilar, getVehicleBySlug } from "@/lib/vehicles";

export async function generateStaticParams() {
  return (await getAllVehicles()).map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = await getVehicleBySlug((await params).slug);
  if (!v) return {};
  return { title: `${v.make} ${v.model} ${v.version} ${v.condition === "0km" ? "0 km" : v.year}` };
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = await getVehicleBySlug((await params).slug);
  if (!v) notFound();
  const branch = getBranch(v.branchId);
  const brand = getBrand(v.brandSlug);
  const similar = await getSimilar(v);

  const specs: [string, string][] = [
    ["Condición", v.condition === "0km" ? "0 km" : "Usado"],
    ["Año", String(v.year)],
    ...(v.condition === "usado" ? ([["Kilómetros", formatKm(v.km)]] as [string, string][]) : []),
    ["Transmisión", TRANSMISSION_LABEL[v.transmission]],
    ["Combustible", FUEL_LABEL[v.fuel]],
    ["Tipo", getCategory(v.category)?.name ?? v.category],
    ["Color", v.color],
    ...(v.specs.motor ? ([["Motor", v.specs.motor]] as [string, string][]) : []),
    ...(v.specs.potencia ? ([["Potencia", v.specs.potencia]] as [string, string][]) : []),
    ...(v.specs.autonomia ? ([["Autonomía", v.specs.autonomia]] as [string, string][]) : []),
    ...(v.specs.traccion ? ([["Tracción", v.specs.traccion]] as [string, string][]) : []),
    ...(v.specs.plazas ? ([["Plazas", String(v.specs.plazas)]] as [string, string][]) : []),
  ];
  const listHref = `/autos?condicion=${v.condition}`;

  return (
    <>
      <div className="wrap py-8 md:py-12">
        <nav aria-label="Ruta" className="text-[13px] text-gray-text">
          <Link href="/" className="hover:text-black">Inicio</Link> <span aria-hidden>/</span>{" "}
          <Link href={listHref} className="hover:text-black">{v.condition === "0km" ? "0 km" : "Usados"}</Link> <span aria-hidden>/</span>{" "}
          <span className="text-black">{v.make} {v.model}</span>
        </nav>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Galería */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-[8px]">
              <VehiclePhoto src={v.photos[0]} alt={`${v.make} ${v.model} ${v.version}`} category={v.category} priority label="Foto a cargar desde el backoffice" />
            </div>
            {v.photos.length > 1 && (
              <div className="mt-3 grid grid-cols-4 gap-3">
                {v.photos.slice(1, 5).map((src) => (
                  <div key={src} className="overflow-hidden rounded-[6px]">
                    <VehiclePhoto src={src} alt="" category={v.category} />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Resumen y acciones */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-2">
                {brand && <span className="h-2.5 w-2.5 rounded-full" style={{ background: brand.accent }} aria-hidden />}
                <p className="t-label text-gray-text">{brand ? brand.dealerName : v.make} · {v.condition === "0km" ? "0 km" : "Usado seleccionado"}</p>
              </div>
              <h1 className="t-h1 mt-3">{v.make} {v.model}</h1>
              {v.version && <p className="t-body-l mt-1 text-gray-text">{v.version}</p>}
              <ul className="mt-5 flex flex-wrap gap-2 text-[14px]">
                {[v.condition === "0km" ? "0 km" : String(v.year), ...(v.condition === "usado" ? [formatKm(v.km)] : []), TRANSMISSION_LABEL[v.transmission], FUEL_LABEL[v.fuel]].map((t) => (
                  <li key={t} className="rounded-full bg-white px-3 py-1.5 font-semibold">{t}</li>
                ))}
              </ul>
              <div className="mt-6 rounded-[8px] bg-white p-6">
                <p className="text-[14px] text-gray-text">Precio</p>
                <p className="mt-1 text-[32px] font-extrabold leading-none">{formatPrice(v)}</p>
                {v.financeable && <p className="mt-2 text-[14px] text-gray-text">Con opciones de financiación. Consultá con tu asesor.</p>}
                <div className="mt-6 grid gap-3">
                  <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-dark">Consultar por WhatsApp</a>
                  <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-outline">
                    Coordinar visita
                  </a>
                  <a href={waLink(`${vehicleWaText(v)} Quiero coordinar una prueba de manejo.`)} target="_blank" rel="noopener" className="btn btn-outline">
                    Reservar una prueba de manejo
                  </a>
                </div>
              </div>
              {branch && (
                <div className="mt-4 flex items-start justify-between gap-4 rounded-[8px] border border-gray-line p-5">
                  <div>
                    <p className="t-label text-[11px] text-gray-text">Dónde verlo</p>
                    <p className="mt-1.5 font-bold">{branch.name}</p>
                    <p className="text-[14px] text-gray-text">{branch.street} · {branch.zone}</p>
                  </div>
                  {!branch.pending && (
                    <a className="shrink-0 text-[14px] font-semibold underline underline-offset-4" target="_blank" rel="noopener" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${branch.street}, ${branch.zone}, Buenos Aires`)}`}>
                      Cómo llegar
                    </a>
                  )}
                </div>
              )}
              <p className="mt-4 text-[13px] text-gray-text">Ref. {v.id} · Imágenes de carácter ilustrativo.</p>
            </div>
          </div>
        </div>

        {/* Ficha técnica */}
        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
          <section className="lg:col-span-7" aria-labelledby="ficha">
            <h2 id="ficha" className="t-h2">Ficha técnica</h2>
            <dl className="mt-6 grid border-t border-gray-line sm:grid-cols-2 sm:gap-x-8">
              {specs.map(([k, val]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-gray-line py-3.5 text-[15px]">
                  <dt className="text-gray-text">{k}</dt>
                  <dd className="text-right font-semibold">{val}</dd>
                </div>
              ))}
            </dl>
            <h3 className="t-h3 mt-10">Equipamiento destacado</h3>
            <ul className="mt-4 grid gap-2 sm:grid-cols-2">
              {v.equipment.map((e) => (
                <li key={e} className="flex gap-2.5 text-[15px]"><span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-bavarian" />{e}</li>
              ))}
            </ul>
            <p className="mt-8 text-graphite">{v.description}</p>
          </section>
          <section className="lg:col-span-5" aria-labelledby="contacto-auto">
            <h2 id="contacto-auto" className="t-h3">¿Preferís que te llamemos?</h2>
            <p className="mt-2 text-gray-text">Dejanos tus datos y un asesor te contacta por este auto.</p>
            <div className="mt-5">
              <LeadForm defaultBrand={v.brandSlug ?? "usados"} vehicleRef={`${v.make} ${v.model} (ref. ${v.id})`} />
            </div>
          </section>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="bg-white">
          <div className="wrap py-16">
            <h2 className="t-h2">También te puede interesar</h2>
            <p className="mt-2 text-gray-text">{v.condition === "0km" ? `Más modelos 0 km de ${v.make}.` : "Otros usados seleccionados que pueden servirte."}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((s) => (
                <VehicleCard key={s.id} v={s} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Barra fija en mobile */}
      <div className="sticky bottom-0 z-30 border-t border-gray-line bg-white/95 backdrop-blur lg:hidden">
        <div className="wrap flex items-center gap-3 py-3 pr-24">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-gray-text">{v.make} {v.model}</p>
            <p className="font-bold">{formatPrice(v)}</p>
          </div>
          <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-dark px-5">Consultar</a>
        </div>
      </div>
    </>
  );
}
