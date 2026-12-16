import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Filters, { ActiveFilters, SortSelect, type Facets } from "@/components/Filters";
import VehicleCard from "@/components/VehicleCard";
import { CATEGORIES, FUEL_LABEL } from "@/lib/catalog";
import { applyFilters, getAllVehicles, makesWithCount, parseFilters } from "@/lib/vehicles";

const PER_PAGE = 12;
type SP = Record<string, string | string[] | undefined>;

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const f = parseFilters(await searchParams);
  return { title: f.condicion === "0km" ? "0 km" : f.condicion === "usado" ? "Usados seleccionados" : "Stock disponible" };
}

export default async function AutosPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const filters = parseFilters(sp);
  const all = await getAllVehicles();
  const results = applyFilters(all, filters);

  // Conteos sobre el stock de la condición elegida, para que los números del panel sean coherentes.
  const base = filters.condicion ? all.filter((v) => v.condition === filters.condicion) : all;
  const facets: Facets = {
    marca: makesWithCount(base).map((m) => ({ value: m.slug, label: m.name, count: m.count })),
    categoria: CATEGORIES.map((c) => ({ value: c.slug, label: c.name, count: base.filter((v) => v.category === c.slug).length })).filter((o) => o.count),
    combustible: (Object.keys(FUEL_LABEL) as (keyof typeof FUEL_LABEL)[]).map((k) => ({ value: k, label: FUEL_LABEL[k], count: base.filter((v) => v.fuel === k).length })).filter((o) => o.count),
    years: [...new Set(all.map((v) => v.year))].sort((a, b) => b - a),
  };
  const labels = {
    marca: Object.fromEntries(makesWithCount(all).map((m) => [m.slug, m.name])),
    categoria: Object.fromEntries(CATEGORIES.map((c) => [c.slug, c.name])),
    combustible: FUEL_LABEL as Record<string, string>,
  };

  const page = Math.max(1, Number(Array.isArray(sp.pagina) ? sp.pagina[0] : sp.pagina) || 1);
  const pages = Math.max(1, Math.ceil(results.length / PER_PAGE));
  const shown = results.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const pageHref = (n: number) => {
    const p = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (v && k !== "pagina" ? [[k, String(v)]] : [])));
    if (n > 1) p.set("pagina", String(n));
    return `/autos${p.size ? `?${p}` : ""}`;
  };

  const title = filters.condicion === "0km" ? "0 km" : filters.condicion === "usado" ? "Usados seleccionados" : "Stock disponible";

  return (
    <div className="wrap py-10 md:py-14">
      <nav aria-label="Ruta" className="text-[13px] text-gray-text">
        <Link href="/" className="hover:text-black">Inicio</Link> <span aria-hidden>/</span> <span className="text-black">{title}</span>
      </nav>
      <h1 className="t-h1 mt-3">{title}</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Suspense>
            <Filters facets={facets} total={results.length} />
          </Suspense>
        </div>
        <div className="lg:col-span-9">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-[15px]" aria-live="polite">
              <strong>{results.length}</strong> {results.length === 1 ? "auto" : "autos"}
            </p>
            <Suspense>
              <SortSelect />
            </Suspense>
          </div>
          <div className="mt-4">
            <Suspense>
              <ActiveFilters labels={labels} />
            </Suspense>
          </div>

          {shown.length ? (
            <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
              {shown.map((v, i) => (
                <VehicleCard key={v.id} v={v} priority={i < 3} />
              ))}
            </div>
          ) : (
            <div className="mt-6 rounded-[8px] bg-white p-10 text-center">
              <p className="t-h3">No encontramos autos con esos filtros.</p>
              <p className="mt-2 text-gray-text">Probá quitar alguno o escribinos y te avisamos cuando entre uno.</p>
              <Link href="/autos" className="btn btn-dark mt-6">Ver todo el stock</Link>
            </div>
          )}

          {pages > 1 && (
            <nav aria-label="Páginas" className="mt-10 flex items-center justify-center gap-2">
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <Link key={n} href={pageHref(n)} aria-current={n === page ? "page" : undefined} className={`flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-semibold ${n === page ? "bg-black text-white" : "bg-white hover:bg-gray-line"}`}>
                  {n}
                </Link>
              ))}
            </nav>
          )}
        </div>
      </div>
    </div>
  );
}
