import Image from "next/image";
import Link from "next/link";
import FeaturedMonth from "@/components/FeaturedMonth";
import HeroTitle from "@/components/HeroTitle";
import HeroVideo from "@/components/HeroVideo";
import { BrandShowcase, CategoryShowcase, HeroSearch, ReviewsCarousel, type SearchItem } from "@/components/HomeShowcases";
import LeadForm from "@/components/LeadForm";
import Strip from "@/components/Strip";
import VehicleCard from "@/components/VehicleCard";
import { Icon, WhatsAppIcon, type IconName } from "@/components/icons";
import { BRANCHES, BRANDS, CATEGORIES, FAMILY, REVIEWS, SITE, getBrand } from "@/lib/catalog";
import { waLink } from "@/lib/format";
import { getAllVehicles, getVehicles, makesWithCount, modelSlug } from "@/lib/vehicles";

const mapsLink = (street: string, zone: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, ${zone}, Buenos Aires`)}`;

export default async function Home() {
  const all = await getAllVehicles();
  const ordered = await getVehicles({ orden: "destacados" });
  const usados = ordered.filter((v) => v.condition === "usado");
  const makes = makesWithCount(all);

  // Destacado del mes: Honda City Hatchback EXL (definido por el cliente).
  const city = all.find((v) => v.model === "City Hatchback" && v.version === "EXL");
  const featuredMonth = city ? [{ vehicle: city, image: "/img/autos/destacado-city.webp", brandName: getBrand(city.brandSlug)?.dealerName ?? city.make }] : [];

  const items: SearchItem[] = all.map((v) => ({
    c: v.condition,
    m: makes.find((m) => m.name === v.make)!.slug,
    mo: modelSlug(v.model),
    ml: `${v.make} ${v.model}`,
    k: v.category,
  }));
  const categories = CATEGORIES.filter((c) => all.some((v) => v.category === c.slug));

  // Por tipo: primero los 0 km (prioridad del grupo) y, si faltan, usados.
  const groups = categories
    .map((cat) => {
      const list = ordered.filter((v) => v.category === cat.slug);
      const sorted = [...list.filter((v) => v.condition === "0km"), ...list.filter((v) => v.condition === "usado")];
      return { cat, vehicles: sorted.slice(0, 8), total: list.length };
    })
    .sort((a, b) => b.total - a.total);

  const byBrand = BRANDS.map((brand) => ({
    brand,
    vehicles: ordered.filter((v) => v.brandSlug === brand.slug && v.condition === "0km"),
  })).filter((b) => b.vehicles.length);

  const showrooms = BRANCHES.filter((b) => b.kind === "ventas" && !b.pending).length;
  const stats = [
    { n: "+50", l: "años en el rubro" },
    { n: String(BRANDS.length), l: "marcas oficiales" },
    { n: String(showrooms), l: "showrooms en Puerto Madero y Retiro" },
    { n: String(all.length), l: "autos en stock hoy" },
  ];

  const values: { icon: IconName; t: string; d: string }[] = [
    { icon: "seat", t: "Te atienden los dueños", d: "Héctor y Mauro Guini están todos los días en los concesionarios y conocen a cada cliente." },
    { icon: "wrench", t: "Postventa propia", d: "Centro de servicio en Barracas con repuestos y accesorios originales, para después de la entrega." },
    { icon: "coins", t: "Financiación y leasing", d: "Un asesor arma con vos las opciones según el auto, el anticipo y la cantidad de cuotas." },
    { icon: "swap", t: "Tomamos tu usado", d: "Lo cotizamos con fotos por WhatsApp y lo usás como parte de pago de tu próximo auto." },
  ];

  return (
    <>
      {/* Hero con buscador */}
      <section className="relative overflow-hidden bg-navy text-white">
        <HeroVideo />
        {/* Degradé para que el texto se lea sobre tomas claras */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy/85 via-navy/55 to-navy/90 md:bg-gradient-to-r md:from-navy/90 md:via-navy/60 md:to-navy/10" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-navy/85 to-transparent" />
        <div className="wrap relative flex min-h-[calc(100svh-72px)] flex-col justify-center pb-28 pt-14 md:min-h-[640px] md:pb-36 md:pt-20 lg:min-h-[720px] lg:pt-24">
          <p className="t-label text-white/70">0 km y usados · Puerto Madero y Retiro</p>
          <HeroTitle />
          <p className="t-body-l mt-5 max-w-[560px] text-white/85">
            Honda, Hyundai, Jetour, GAC, Dongfeng y Geely en un solo lugar, con usados seleccionados y postventa propia.
          </p>
          <div className="mt-10 max-w-[860px]">
            <HeroSearch items={items} makes={makes} categories={categories} />
          </div>
        </div>
      </section>

      {/* Por tipo de auto (pestañas sobre el borde del hero) */}
      <div className="bg-off-white pb-16 md:pb-24">
        <CategoryShowcase groups={groups} />
      </div>

      <FeaturedMonth items={featuredMonth} />

      {/* Comprar o entregar el usado */}
      <section className="bg-off-white">
        <div className="wrap grid gap-5 py-16 md:grid-cols-2 md:py-24">
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] bg-bavarian-soft p-8 md:p-12">
            <div className="max-w-[340px]">
              <h2 className="text-[28px] font-extrabold leading-tight">¿Estás buscando tu próximo auto?</h2>
              <p className="mt-3 text-graphite">Todo el stock de las seis marcas y los usados seleccionados, con filtros por tipo, año y kilómetros.</p>
            </div>
            <Link href="/autos" className="btn btn-dark mt-8 self-start">Ver el stock <Icon name="arrow" size={16} /></Link>
            <Icon name="car" size={120} strokeWidth={1} className="pointer-events-none absolute -bottom-4 right-6 text-bavarian/25" />
          </div>
          <div className="relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[24px] bg-white p-8 md:p-12">
            <div className="max-w-[340px]">
              <h2 className="text-[28px] font-extrabold leading-tight">¿Querés entregar tu usado?</h2>
              <p className="mt-3 text-graphite">Mandanos fotos y datos por WhatsApp, te pasamos una cotización y la usás como parte de pago.</p>
            </div>
            <a href={waLink("Hola, quiero cotizar mi usado. Les paso los datos:")} target="_blank" rel="noopener" className="btn btn-wa-solid mt-8 self-start">
              <WhatsAppIcon size={18} /> Cotizar mi usado
            </a>
            <Icon name="swap" size={120} strokeWidth={1} className="pointer-events-none absolute -bottom-4 right-6 text-black/10" />
          </div>
        </div>
      </section>

      <BrandShowcase brands={byBrand} />

      {/* Usados */}
      <Strip title="Usados seleccionados" subtitle="Unidades revisadas por nuestro equipo, con la documentación al día." href="/autos?condicion=usado" hrefLabel={`Ver los ${usados.length} usados`} tone="white">
        {usados.map((v) => (
          <div key={v.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
            <VehicleCard v={v} />
          </div>
        ))}
      </Strip>

      {/* Lo que importa */}
      <section className="bg-off-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="t-h2">Lo que importa cuando comprás un auto</h2>
            <p className="mt-4 text-gray-text">{SITE.years} de una misma familia en el rubro, con las mismas reglas en las seis marcas.</p>
          </div>
          <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
            {values.map((x) => (
              <li key={x.t}>
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-bavarian-soft text-bavarian">
                  <Icon name={x.icon} size={24} />
                </span>
                <h3 className="mt-5 text-[18px] font-bold">{x.t}</h3>
                <p className="mt-2 text-[15px] text-gray-text">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Familia */}
      <section className="bg-graphite text-white">
        <div className="wrap grid gap-12 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="t-label text-white/60">Nuestra historia</p>
            <h2 className="t-h1 mt-3">Tres generaciones al frente.</h2>
            <p className="t-body-l mt-5 text-white/80">
              La historia empieza con León Guini. Su hijo Héctor fundó el grupo y hoy lo conduce junto a Mauro: {SITE.years.toLowerCase()} de una misma familia en el rubro.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3 md:gap-5 lg:col-span-7">
            {FAMILY.map((p) => (
              <li key={p.name}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[16px] bg-black">
                  <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 260px, 33vw" className="object-cover" />
                </div>
                <p className="mt-3 text-[15px] font-bold md:text-[17px]">{p.name}</p>
                <p className="text-[13px] text-white/60 md:text-[14px]">{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Financiación */}
      <section id="financiacion" className="scroll-mt-24 bg-white">
        <div className="wrap grid items-center gap-10 py-16 md:py-24 lg:grid-cols-2 lg:gap-16">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]">
            <Image src="/img/showrooms/hyundai-2.webp" alt="Showroom de Hyundai Guini en Puerto Madero" fill sizes="(min-width: 1024px) 600px, 100vw" className="object-cover" />
          </div>
          <div>
            <p className="t-label text-gray-text">Financiación</p>
            <h2 className="t-h1 mt-3">Financiación y leasing para 0 km y usados.</h2>
            <p className="t-body-l mt-5 text-graphite">
              Un asesor revisa con vos las opciones según el auto, el anticipo y la cantidad de cuotas. En cada ficha podés simular la cuota antes de consultar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={waLink("Hola, quiero consultar opciones de financiación.")} target="_blank" rel="noopener" className="btn btn-dark">Consultar financiación <Icon name="arrow" size={16} /></a>
              <Link href="/autos" className="btn btn-outline">Elegir un auto</Link>
            </div>
          </div>
        </div>
      </section>

      {/* Números */}
      <section className="border-y border-gray-line bg-off-white">
        <ul className="wrap grid grid-cols-2 gap-y-10 py-14 text-center md:grid-cols-4 md:py-16">
          {stats.map((s) => (
            <li key={s.l}>
              <p className="text-[40px] font-extrabold leading-none md:text-[52px]">{s.n}</p>
              <p className="mx-auto mt-3 max-w-[200px] text-[13px] font-semibold uppercase tracking-[0.06em] text-gray-text">{s.l}</p>
            </li>
          ))}
        </ul>
      </section>

      <ReviewsCarousel reviews={REVIEWS} />

      {/* Marcas */}
      <section className="bg-white">
        <div className="wrap pb-16 md:pb-24">
          <div className="flex items-end justify-between gap-6">
            <h2 className="t-h2">Explorá nuestras marcas</h2>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BRANDS.map((b) => (
              <li key={b.slug}>
                <Link href={`/marcas/${b.slug}`} className="group block overflow-hidden rounded-[16px] ring-1 ring-black/10 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]">
                  <Image src={b.logo} alt={b.dealerName} width={400} height={200} className="h-auto w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Showrooms */}
      <section id="showrooms" className="scroll-mt-24 bg-off-white">
        <div className="wrap py-16 md:py-24">
          <h2 className="t-h1">Nuestros showrooms</h2>
          <div className="mt-10 grid gap-10 lg:grid-cols-3">
            {[
              { title: "Puerto Madero", items: BRANCHES.filter((b) => b.kind === "ventas" && b.zone === "Puerto Madero") },
              { title: "La Recova de Posadas · Retiro", items: BRANCHES.filter((b) => b.zone === "Retiro") },
              { title: "Postventa · Barracas", items: BRANCHES.filter((b) => b.kind === "postventa") },
            ].map((g) => (
              <div key={g.title}>
                <h3 className="t-label text-gray-text">{g.title}</h3>
                <ul className="mt-4 divide-y divide-gray-line border-y border-gray-line">
                  {g.items.map((b) => (
                    <li key={b.id} className="flex items-center justify-between gap-4 py-4">
                      <div>
                        <p className="font-bold">{b.name}</p>
                        <p className="text-[14px] text-gray-text">{b.street}</p>
                        {b.services && <p className="text-[13px] text-gray-text">{b.services.join(" · ")}</p>}
                      </div>
                      {!b.pending && (
                        <a href={mapsLink(b.street, b.zone)} target="_blank" rel="noopener" className="inline-flex shrink-0 items-center gap-1 text-[14px] font-semibold text-bavarian hover:underline">
                          Cómo llegar <Icon name="arrow" size={15} />
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Franja de contacto */}
      <section className="bg-bavarian text-white">
        <div className="wrap flex flex-col items-start justify-between gap-6 py-10 md:flex-row md:items-center">
          <p className="text-[24px] font-bold md:text-[28px]">¿Tenés una consulta? Escribinos.</p>
          <a href={waLink("Hola, quiero hacer una consulta.")} target="_blank" rel="noopener" className="btn btn-wa-solid">
            <WhatsAppIcon size={18} /> Escribir por WhatsApp
          </a>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="scroll-mt-24 bg-navy text-white">
        <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="t-h1">¿Querés que te contactemos?</h2>
            <p className="t-body-l mt-4 text-white/75">Dejanos tus datos y un asesor de la marca que elijas te escribe para coordinar una visita o una prueba de manejo.</p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <LeadForm dark />
          </div>
        </div>
      </section>
    </>
  );
}
