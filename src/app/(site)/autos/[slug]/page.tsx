import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FinanceCalculator from "@/components/FinanceCalculator";
import Gallery from "@/components/Gallery";
import LeadForm from "@/components/LeadForm";
import SaveButton from "@/components/SaveButton";
import ShareButton from "@/components/ShareButton";
import Strip from "@/components/Strip";
import VehicleCard from "@/components/VehicleCard";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons";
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

function Block({ id, title, children }: { id?: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-t` : undefined} className="border-t border-gray-line pt-10">
      <h2 id={id ? `${id}-t` : undefined} className="text-[24px] font-bold md:text-[26px]">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  );
}

export default async function VehiclePage({ params }: { params: Promise<{ slug: string }> }) {
  const v = await getVehicleBySlug((await params).slug);
  if (!v) notFound();
  const branch = getBranch(v.branchId);
  const brand = getBrand(v.brandSlug);
  const similar = await getSimilar(v, 8);
  const label = `${v.make} ${v.model}`;
  const isNew = v.condition === "0km";

  const overview: { icon: IconName; k: string; val: string }[] = [
    { icon: "car", k: "Tipo", val: getCategory(v.category)?.name ?? v.category },
    { icon: "tag", k: "Condición", val: isNew ? "0 km" : "Usado" },
    { icon: "gauge", k: "Kilómetros", val: isNew ? "0 km" : formatKm(v.km) },
    { icon: "calendar", k: "Año", val: String(v.year) },
    { icon: "fuel", k: "Combustible", val: FUEL_LABEL[v.fuel] },
    { icon: "gear", k: "Transmisión", val: TRANSMISSION_LABEL[v.transmission] },
    ...(v.color ? [{ icon: "palette" as const, k: "Color", val: v.color }] : []),
    ...(v.specs.motor ? [{ icon: "engine" as const, k: "Motor", val: v.specs.motor }] : []),
    ...(v.specs.potencia ? [{ icon: "engine" as const, k: "Potencia", val: v.specs.potencia }] : []),
    ...(v.specs.autonomia ? [{ icon: "gauge" as const, k: "Autonomía", val: v.specs.autonomia }] : []),
    ...(v.specs.traccion ? [{ icon: "wheel" as const, k: "Tracción", val: v.specs.traccion }] : []),
    ...(v.specs.puertas ? [{ icon: "door" as const, k: "Puertas", val: String(v.specs.puertas) }] : []),
    ...(v.specs.plazas ? [{ icon: "seat" as const, k: "Plazas", val: String(v.specs.plazas) }] : []),
    { icon: "tag", k: "Referencia", val: String(v.id) },
  ];
  const chips: { icon: IconName; text: string }[] = [
    { icon: "calendar", text: String(v.year) },
    { icon: "gauge", text: isNew ? "0 km" : formatKm(v.km) },
    { icon: "gear", text: TRANSMISSION_LABEL[v.transmission] },
    { icon: "fuel", text: FUEL_LABEL[v.fuel] },
  ];
  const address = branch && !branch.pending ? `${branch.street}, ${branch.zone}, Buenos Aires` : null;
  const stockHref = brand ? `/marcas/${brand.slug}` : "/autos?condicion=usado";
  const stockLabel = brand ? `Ver todo el stock de ${brand.dealerName}` : "Ver todos los usados";

  return (
    <>
      <div className="wrap py-8 md:py-12">
        <nav aria-label="Ruta" className="text-[13px]">
          <Link href="/" className="text-bavarian hover:underline">Inicio</Link> <span aria-hidden className="mx-1 text-gray-text">/</span>{" "}
          <Link href={`/autos?condicion=${v.condition}`} className="text-bavarian hover:underline">{isNew ? "0 km" : "Usados"}</Link> <span aria-hidden className="mx-1 text-gray-text">/</span> <span>{label}</span>
        </nav>

        {/* Encabezado */}
        <div className="mt-4 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="min-w-0">
            <h1 className="t-h1">{label}</h1>
            {v.version && <p className="mt-1 text-[16px] text-gray-text">{v.version}{brand ? ` · ${brand.dealerName}` : ""}</p>}
            <ul className="mt-4 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c.text} className="inline-flex items-center gap-1.5 rounded-full bg-bavarian-soft px-3 py-1.5 text-[13px] font-semibold text-bavarian">
                  <Icon name={c.icon} size={15} /> {c.text}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex shrink-0 flex-col gap-3 md:items-end">
            <div className="flex items-center gap-5">
              <ShareButton title={label} />
              <SaveButton id={v.id} label={label} withText />
            </div>
            <p className="text-[32px] font-extrabold leading-none md:text-[36px]">{formatPrice(v)}</p>
            {v.financeable && (
              <a href="#financiacion" className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-bavarian hover:underline">
                <Icon name="coins" size={16} /> Simular financiación
              </a>
            )}
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_380px]">
          {/* Columna principal */}
          <div className="min-w-0 space-y-10">
            <Gallery photos={v.photos} alt={`${label} ${v.version}`} category={v.category} />

            <Block id="resumen" title="Resumen">
              <dl className="grid gap-x-10 sm:grid-cols-2">
                {overview.map((o) => (
                  <div key={o.k} className="flex items-center gap-3 border-b border-gray-line py-3 text-[15px]">
                    <Icon name={o.icon} size={18} className="shrink-0 text-graphite" />
                    <dt className="w-32 shrink-0 text-gray-text">{o.k}</dt>
                    <dd className="font-semibold">{o.val}</dd>
                  </div>
                ))}
              </dl>
            </Block>

            {v.description && (
              <Block title="Descripción">
                <p className="max-w-[720px] text-[16px] leading-relaxed text-graphite">{v.description}</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bavarian-soft px-5 text-[14px] font-semibold text-bavarian hover:bg-bavarian hover:text-white">
                    <Icon name="calendar" size={16} /> Coordinar visita
                  </a>
                  <a href={waLink(`${vehicleWaText(v)} Quiero coordinar una prueba de manejo.`)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bavarian-soft px-5 text-[14px] font-semibold text-bavarian hover:bg-bavarian hover:text-white">
                    <Icon name="wheel" size={16} /> Prueba de manejo
                  </a>
                  <a href={waLink(`Hola, me interesa el ${label} (ref. ${v.id}) y quiero entregar mi usado como parte de pago. Les paso los datos:`)} target="_blank" rel="noopener" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-bavarian-soft px-5 text-[14px] font-semibold text-bavarian hover:bg-bavarian hover:text-white">
                    <Icon name="swap" size={16} /> Entregar mi usado
                  </a>
                </div>
              </Block>
            )}

            {v.equipment.length > 0 && (
              <Block title="Equipamiento">
                <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2 xl:grid-cols-3">
                  {v.equipment.map((e) => (
                    <li key={e} className="flex items-start gap-2.5 text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-bavarian-soft text-bavarian"><Icon name="check" size={12} strokeWidth={2.4} /></span>
                      {e}
                    </li>
                  ))}
                </ul>
              </Block>
            )}

            {branch && (
              <Block title="Dónde verlo">
                <p className="font-bold">{branch.name}</p>
                <p className="text-gray-text">{branch.street} · {branch.zone}</p>
                {address && (
                  <>
                    <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener" className="mt-2 inline-flex items-center gap-1 text-[14px] font-semibold text-bavarian hover:underline">
                      Cómo llegar <Icon name="arrow" size={15} />
                    </a>
                    <div className="mt-5 overflow-hidden rounded-[16px] border border-gray-line">
                      <iframe title={`Mapa de ${branch.name}`} src={`https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=15&output=embed`} className="h-[320px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
                    </div>
                  </>
                )}
              </Block>
            )}

            {v.financeable && (
              <Block id="financiacion" title="Calculadora de financiación">
                <FinanceCalculator price={v.price} currency={v.currency} vehicleLabel={`${label} ${v.version} (ref. ${v.id})`} />
              </Block>
            )}

            <Block id="contacto-auto" title="¿Preferís que te llamemos?">
              <p className="-mt-2 mb-5 text-gray-text">Dejanos tus datos y un asesor te contacta por este auto.</p>
              <div className="max-w-[560px]">
                <LeadForm defaultBrand={v.brandSlug ?? "usados"} vehicleRef={`${label} (ref. ${v.id})`} />
              </div>
            </Block>
          </div>

          {/* Concesionario */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[16px] border border-gray-line bg-white p-6">
              <div className="flex items-center gap-4">
                {brand ? (
                  <Image src={brand.logo} alt={brand.dealerName} width={400} height={200} className="h-12 w-24 shrink-0 rounded-[10px] object-cover" />
                ) : (
                  <span className="flex h-12 w-24 shrink-0 items-center justify-center rounded-[10px] bg-black text-[12px] font-bold text-white">USADOS</span>
                )}
                <div className="min-w-0">
                  <p className="font-bold leading-tight">{branch?.name ?? "Grupo Bavarian"}</p>
                  {branch && <p className="truncate text-[13px] text-gray-text">{branch.street} · {branch.zone}</p>}
                </div>
              </div>
              {address && (
                <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`} target="_blank" rel="noopener" className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-off-white px-3 py-1.5 text-[13px] font-semibold hover:bg-black hover:text-white">
                  <Icon name="pin" size={15} /> Cómo llegar
                </a>
              )}
              <div className="mt-6 grid gap-2.5">
                <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid w-full">
                  <WhatsAppIcon size={18} /> Consultar por WhatsApp
                </a>
                <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-dark w-full">Coordinar visita</a>
                <a href={waLink(`${vehicleWaText(v)} Quiero coordinar una prueba de manejo.`)} target="_blank" rel="noopener" className="btn btn-outline w-full">Reservar una prueba de manejo</a>
              </div>
              <Link href={stockHref} className="mt-5 inline-flex w-full items-center justify-center gap-1 text-[14px] font-semibold hover:underline">
                {stockLabel} <Icon name="arrow" size={15} />
              </Link>
            </div>
            <p className="mt-3 px-2 text-[12px] text-gray-text">Ref. {v.id} · Imágenes de carácter ilustrativo. Precio y disponibilidad a confirmar con un asesor.</p>
          </aside>
        </div>
      </div>

      {similar.length > 0 && (
        <Strip
          title="También te puede interesar"
          subtitle={isNew ? `Más modelos 0 km de ${v.make}.` : "Otros usados seleccionados que pueden servirte."}
          href={stockHref}
          hrefLabel={stockLabel}
          tone="white"
        >
          {similar.map((s) => (
            <div key={s.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
              <VehicleCard v={s} />
            </div>
          ))}
        </Strip>
      )}

      {/* Barra fija en mobile */}
      <div className="sticky bottom-0 z-30 border-t border-gray-line bg-white/95 backdrop-blur lg:hidden">
        <div className="wrap flex items-center gap-3 py-3 pr-20">
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-gray-text">{label}</p>
            <p className="font-bold">{formatPrice(v)}</p>
          </div>
          <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid px-5">
            <WhatsAppIcon size={16} /> Consultar
          </a>
        </div>
      </div>
    </>
  );
}
