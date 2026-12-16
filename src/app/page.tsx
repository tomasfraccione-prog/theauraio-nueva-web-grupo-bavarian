import Image from "next/image";
import Link from "next/link";
import FeaturedMonth from "@/components/FeaturedMonth";
import HeroTitle from "@/components/HeroTitle";
import Strip from "@/components/Strip";
import { CategoryIcon } from "@/components/icons";
import LeadForm from "@/components/LeadForm";
import SearchBox from "@/components/SearchBox";
import VehicleCard from "@/components/VehicleCard";
import { BRANCHES, BRANDS, CATEGORIES, FAMILY, REVIEWS, SITE, getBrand } from "@/lib/catalog";
import { waLink } from "@/lib/format";
import { getAllVehicles, getVehicles, makesWithCount } from "@/lib/vehicles";

const mapsLink = (street: string, zone: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${street}, ${zone}, Buenos Aires`)}`;

export default async function Home() {
  const all = await getAllVehicles();
  const ordered = await getVehicles({ orden: "destacados" });
  const nuevos = ordered.filter((v) => v.condition === "0km");
  const usados = ordered.filter((v) => v.condition === "usado");
  // Destacado del mes: Honda City Hatchback EXL (definido por el cliente).
  const city = all.find((v) => v.model === "City Hatchback" && v.version === "EXL");
  const featuredMonth = city ? [{ vehicle: city, image: "/img/autos/destacado-city.webp", brandName: getBrand(city.brandSlug)?.dealerName ?? city.make }] : [];
  const makes = makesWithCount(all);
  const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const items = all.map((v) => ({ c: v.condition, m: makes.find((m) => m.name === v.make)!.slug, k: v.category, t: norm(`${v.make} ${v.model} ${v.version} ${v.year}`) }));
  const catCount = (slug: string) => all.filter((v) => v.category === slug).length;

  return (
    <>
      {/* Hero + buscador */}
      <section className="relative overflow-hidden bg-navy text-white">
        <Image src="/img/showrooms/honda-2.webp" alt="" fill priority sizes="100vw" className="object-cover object-center opacity-70" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/10" />
        <div className="wrap relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-12 lg:py-28">
          <div className="lg:col-span-7">
            <p className="t-label text-white/70">Puerto Madero · Retiro</p>
            <HeroTitle />
            <p className="t-body-l mt-5 max-w-[520px] text-white/85">
              Honda, Hyundai, Jetour, GAC, Dongfeng y Geely en un solo lugar, con 0 km, usados seleccionados y postventa propia.
            </p>
            <div className="mt-8 hidden gap-3 sm:flex">
              <Link href="/autos?condicion=0km" className="btn btn-light">Ver 0 km</Link>
              <Link href="/autos?condicion=usado" className="btn btn-outline-light">Ver usados</Link>
            </div>
          </div>
          <div className="lg:col-span-5 lg:col-start-8">
            <SearchBox items={items} makes={makes} categories={CATEGORIES.filter((c) => catCount(c.slug) > 0)} />
          </div>
        </div>
      </section>

      {/* Marcas (logos oficiales) */}
      <section aria-labelledby="marcas-chips" className="bg-off-white">
        <div className="wrap pt-10 md:pt-12">
          <h2 id="marcas-chips" className="t-label text-gray-text">Nuestras marcas</h2>
          <ul className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 md:gap-4">
            {BRANDS.map((b) => (
              <li key={b.slug}>
                <Link href={`/marcas/${b.slug}`} className="group block overflow-hidden rounded-[16px] ring-1 ring-black/5 transition hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(0,0,0,0.12)]">
                  <Image src={b.logo} alt={b.dealerName} width={400} height={200} className="h-auto w-full" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <FeaturedMonth items={featuredMonth} />

      {/* Franja 0 km (prioridad) */}
      <Strip title="0 km" subtitle="Toda la línea de nuestras seis marcas, para ver y probar en el showroom." href="/autos?condicion=0km" hrefLabel={`Ver los ${nuevos.length} 0 km`}>
        {nuevos.map((v, i) => (
          <div key={v.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
            <VehicleCard v={v} priority={i < 2} />
          </div>
        ))}
      </Strip>

      {/* Franja usados */}
      <Strip title="Usados seleccionados" subtitle="Unidades revisadas por nuestro equipo, con la documentación al día." href="/autos?condicion=usado" hrefLabel={`Ver los ${usados.length} usados`} tone="white">
        {usados.map((v) => (
          <div key={v.id} className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
            <VehicleCard v={v} />
          </div>
        ))}
      </Strip>

      {/* Categorías */}
      <section className="bg-off-white">
        <div className="wrap py-14 md:py-20">
          <h2 className="t-h2">Buscá por tipo de auto</h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6 md:gap-4">
            {CATEGORIES.map((c) => {
              const n = catCount(c.slug);
              const inner = (
                <>
                  <span className={`flex h-20 w-28 items-center justify-center rounded-full ${n ? "bg-off-white text-black group-hover:bg-black group-hover:text-white" : "bg-off-white text-gray-text"} transition`}>
                    <CategoryIcon slug={c.slug} className="w-16" />
                  </span>
                  <span className="mt-4 text-[16px] font-bold leading-tight">{c.name}</span>
                  <span className="mt-1 text-[13px] text-gray-text">{n ? `${n} ${n === 1 ? "auto" : "autos"}` : "Sin stock por ahora"}</span>
                </>
              );
              return (
                <li key={c.slug}>
                  {n > 0 ? (
                    <Link href={`/autos?categoria=${c.slug}`} className="group flex h-full flex-col items-center rounded-[28px] bg-white px-4 py-6 text-center transition hover:shadow-[0_10px_24px_rgba(0,0,0,0.08)]">
                      {inner}
                    </Link>
                  ) : (
                    <div className="flex h-full flex-col items-center rounded-[28px] bg-white/60 px-4 py-6 text-center">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Marcas del grupo */}
      <section id="marcas" className="scroll-mt-24 bg-off-white">
        <div className="wrap py-16 md:py-24">
          <div className="max-w-[720px]">
            <p className="t-label text-gray-text">{SITE.years} en el rubro</p>
            <h2 className="t-h1 mt-3">Seis marcas, una misma forma de atender.</h2>
            <p className="t-body-l mt-4 text-gray-text">
              Marcas con décadas en el país y marcas recién llegadas, atendidas por el mismo equipo de venta y postventa.
            </p>
          </div>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((b) => {
              const branches = BRANCHES.filter((x) => x.brandSlug === b.slug && x.kind === "ventas");
              return (
                <li key={b.slug} className="card relative flex flex-col">
                  {b.heroImage ? (
                    <div className="relative aspect-[4/3]">
                      <Image src={b.heroImage} alt={`Showroom de ${b.dealerName}`} fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                    </div>
                  ) : (
                    <div className="flex aspect-[4/3] flex-col justify-end bg-navy p-6 text-white">
                      <p className="t-label text-white/60">Nueva marca</p>
                      <p className="mt-2 text-[40px] font-extrabold leading-none">{b.name}</p>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="sr-only">{b.dealerName}</h3>
                    <Image src={b.logo} alt="" width={400} height={200} className="h-14 w-28 rounded-[10px] object-cover" />
                    <ul className="mt-3 space-y-1 text-[14px] text-gray-text">
                      {branches.map((x) => (
                        <li key={x.id}>{x.street} · {x.zone}</li>
                      ))}
                    </ul>
                    <Link href={`/marcas/${b.slug}`} className="mt-6 self-start text-[15px] font-semibold underline underline-offset-4 after:absolute after:inset-0">
                      Ver modelos {b.name}
                    </Link>
                  </div>
                </li>
              );
            })}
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
            <p className="mt-4 text-white/70">
              Los dueños están en los concesionarios, conocen a los clientes y a los equipos de cada marca.
            </p>
          </div>
          <ul className="grid grid-cols-3 gap-3 md:gap-5 lg:col-span-7">
            {FAMILY.map((p) => (
              <li key={p.name}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[8px] bg-black">
                  <Image src={p.photo} alt={p.name} fill sizes="(min-width: 1024px) 260px, 33vw" className="object-cover" />
                </div>
                <p className="mt-3 text-[15px] font-bold md:text-[17px]">{p.name}</p>
                <p className="text-[13px] text-white/60 md:text-[14px]">{p.role}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Por qué comprar acá */}
      <section className="bg-white">
        <div className="wrap py-16 md:py-24">
          <h2 className="t-h2 max-w-[640px]">Por qué elegir Grupo Bavarian</h2>
          <ul className="mt-10 grid gap-8 md:grid-cols-3 md:gap-6">
            {[
              { t: "Te atienden los dueños", d: "Héctor y Mauro Guini son los únicos socios del grupo y están todos los días en los concesionarios." },
              { t: "Postventa propia", d: "Centro de servicio en Barracas con repuestos y accesorios originales: la relación sigue después de la entrega." },
              { t: "Cinco décadas de oficio", d: "Más de 50 años cumpliendo los estándares de venta y postventa de fabricantes internacionales." },
            ].map((x) => (
              <li key={x.t} className="border-t border-black pt-6">
                <h3 className="t-h3">{x.t}</h3>
                <p className="mt-3 text-gray-text">{x.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Financiación y usados */}
      <section id="financiacion" className="scroll-mt-24 bg-off-white">
        <div className="wrap grid gap-5 py-16 md:py-24 lg:grid-cols-2">
          <div className="flex flex-col rounded-[8px] bg-bavarian p-8 text-white md:p-12">
            <p className="t-label text-white/60">Financiación</p>
            <h2 className="t-h2 mt-3">Financiación y leasing para 0 km y usados.</h2>
            <p className="t-body-l mt-4 text-white/80">Un asesor revisa con vos las opciones según el auto, el anticipo y la cantidad de cuotas.</p>
            <a href={waLink("Hola, quiero consultar opciones de financiación.")} target="_blank" rel="noopener" className="btn btn-light mt-8 self-start">
              Consultar financiación
            </a>
          </div>
          <div className="flex flex-col rounded-[8px] bg-black p-8 text-white md:p-12">
            <p className="t-label text-white/60">Tu usado</p>
            <h2 className="t-h2 mt-3">Tomamos tu usado como parte de pago.</h2>
            <ol className="mt-6 grid gap-4 sm:grid-cols-3">
              {["Mandanos fotos y datos por WhatsApp.", "Te pasamos una cotización.", "La usás para tu próximo auto."].map((s, i) => (
                <li key={s} className="rounded-[8px] bg-white/5 p-4">
                  <span className="text-[13px] font-bold text-white/50">0{i + 1}</span>
                  <p className="mt-2 text-[15px] leading-snug">{s}</p>
                </li>
              ))}
            </ol>
            <a href={waLink("Hola, quiero cotizar mi usado. Les paso los datos:")} target="_blank" rel="noopener" className="btn btn-outline-light mt-8 self-start">
              Cotizar mi usado
            </a>
          </div>
        </div>
      </section>

      {/* Reseñas */}
      <section className="bg-white">
        <div className="wrap py-16 md:py-24">
          <h2 className="t-h2">Lo que dicen nuestros clientes</h2>
          <p className="mt-3 text-gray-text">Reseñas de Google de clientes que compraron en nuestros concesionarios.</p>
          <ul className="-mx-5 mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0">
            {REVIEWS.map((r) => (
              <li key={r.author} className="w-[85%] shrink-0 snap-start rounded-[8px] bg-off-white p-6 md:w-auto">
                <p className="text-[15px] tracking-[0.2em] text-black" aria-label="5 de 5 estrellas">★★★★★</p>
                <blockquote className="mt-3 text-[15px] leading-relaxed text-graphite">“{r.text}”</blockquote>
                <div className="mt-5 flex items-center gap-3">
                  <Image src={r.photo} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                  <p className="text-[14px] font-semibold">{r.author} <span className="font-normal text-gray-text">· Google</span></p>
                </div>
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
                        <a href={mapsLink(b.street, b.zone)} target="_blank" rel="noopener" className="shrink-0 text-[14px] font-semibold underline underline-offset-4">
                          Cómo llegar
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

