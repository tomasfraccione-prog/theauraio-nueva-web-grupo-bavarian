import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import Filters, { QuickChips, SortSelect, ViewToggle, type Facets } from "@/components/Filters";
import VehicleCard from "@/components/VehicleCard";
import VehicleRow from "@/components/VehicleRow";
import { Icon } from "@/components/icons";
import { BRANCHES, CATEGORIES, FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/catalog";
import { applyFilters, getAllVehicles, makesWithCount, modelSlug, parseFilters } from "@/lib/vehicles";
import type { Vehicle } from "@/lib/types";

const PER_PAGE = 12;
type SP = Record<string, string | string[] | undefined>;

const titleFor = (c?: string) => (c === "0km" ? "Autos 0 km" : c === "usado" ? "Usados seleccionados" : "Autos 0 km y usados en venta");

export async function generateMetadata({ searchParams }: { searchParams: Promise<SP> }): Promise<Metadata> {
  const f = parseFilters(await searchParams);
  return { title: titleFor(f.condicion) };
}

/** Números de página con puntos suspensivos: 1 … 4 5 6 … 20 */
function pageList(page: number, pages: number): (number | "…")[] {
  const set = new Set([1, pages, page - 1, page, page + 1].filter((n) => n >= 1 && n <= pages));
  const sorted = [...set].sort((a, b) => a - b);
  const out: (number | "…")[] = [];
  sorted.forEach((n, i) => {
    if (i && n - sorted[i - 1] > 1) out.push("…");
    out.push(n);
  });
  return out;
}

const count = (list: Vehicle[], fn: (v: Vehicle) => boolean) => list.filter(fn).length;

export default async function AutosPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const filters = parseFilters(sp);
  const all = await getAllVehicles();
  const results = applyFilters(all, filters);
  const list = (Array.isArray(sp.vista) ? sp.vista[0] : sp.vista) === "lista";

  // Conteos sobre el stock de la condición elegida, para que los números del panel sean coherentes.
  const base = filters.condicion ? all.filter((v) => v.condition === filters.condicion) : all;
  const makeSlug = (m: string) => m.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
  const forModels = filters.marca?.length ? base.filter((v) => filters.marca!.includes(makeSlug(v.make))) : base;
  const models = new Map<string, { label: string; count: number }>();
  forModels.forEach((v) => {
    const k = modelSlug(v.model);
    const e = models.get(k) ?? { label: filters.marca?.length === 1 ? v.model : `${v.make} ${v.model}`, count: 0 };
    e.count++;
    models.set(k, e);
  });

  const facets: Facets = {
    marca: makesWithCount(base).map((m) => ({ value: m.slug, label: m.name, count: m.count })),
    modelo: [...models].map(([value, m]) => ({ value, ...m })).sort((a, b) => a.label.localeCompare(b.label)),
    categoria: CATEGORIES.map((c) => ({ value: c.slug, label: c.name, count: count(base, (v) => v.category === c.slug) })).filter((o) => o.count),
    combustible: (Object.keys(FUEL_LABEL) as (keyof typeof FUEL_LABEL)[]).map((k) => ({ value: k, label: FUEL_LABEL[k], count: count(base, (v) => v.fuel === k) })).filter((o) => o.count),
    transmision: (Object.keys(TRANSMISSION_LABEL) as (keyof typeof TRANSMISSION_LABEL)[]).map((k) => ({ value: k, label: TRANSMISSION_LABEL[k], count: count(base, (v) => v.transmission === k) })).filter((o) => o.count),
    sucursal: BRANCHES.filter((b) => b.kind === "ventas").map((b) => ({ value: b.id, label: `${b.name} · ${b.zone}`, count: count(base, (v) => v.branchId === b.id) })).filter((o) => o.count),
    years: [...new Set(all.map((v) => v.year))].sort((a, b) => b - a),
  };

  const total = results.length;
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(Array.isArray(sp.pagina) ? sp.pagina[0] : sp.pagina) || 1));
  const from = (page - 1) * PER_PAGE;
  const shown = results.slice(from, from + PER_PAGE);
  const pageHref = (n: number) => {
    const p = new URLSearchParams(Object.entries(sp).flatMap(([k, v]) => (v && k !== "pagina" ? [[k, String(v)]] : [])));
    if (n > 1) p.set("pagina", String(n));
    return `/autos${p.size ? `?${p}` : ""}`;
  };
  const title = titleFor(filters.condicion);

  return (
    <div className="wrap py-10 md:py-14">
      <nav aria-label="Ruta" className="text-[13px]">
        <Link href="/" className="text-bavarian hover:underline">Inicio</Link> <span aria-hidden className="mx-1 text-gray-text">/</span> <span>{title}</span>
      </nav>
      <h1 className="t-h1 mt-3">{title}</h1>

      <div className="mt-6">
        <Suspense>
          <QuickChips />
        </Suspense>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[300px_1fr] xl:grid-cols-[320px_1fr]">
        <div>
          <Suspense>
            <Filters facets={facets} total={total} />
          </Suspense>
        </div>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-[14px]" aria-live="polite">
              {total ? <>Mostrando {from + 1} a {from + shown.length} de <strong>{total}</strong> {total === 1 ? "auto" : "autos"}</> : "Sin resultados"}
            </p>
            <div className="flex items-center gap-4">
              <Suspense>
                <SortSelect />
                <ViewToggle />
              </Suspense>
            </div>
          </div>

          {shown.length ? (
            list ? (
              <div className="mt-5 grid gap-5">
                {shown.map((v, i) => <VehicleRow key={v.id} v={v} priority={i < 2} />)}
              </div>
            ) : (
              <div className="mt-5 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {shown.map((v, i) => <VehicleCard key={v.id} v={v} priority={i < 3} />)}
              </div>
            )
          ) : (
            <div className="mt-5 rounded-[16px] border border-gray-line bg-white p-10 text-center">
              <p className="t-h3">No encontramos autos con esos filtros.</p>
              <p className="mt-2 text-gray-text">Probá quitar alguno o escribinos y te avisamos cuando entre uno.</p>
              <Link href="/autos" className="btn btn-dark mt-6">Ver todo el stock</Link>
            </div>
          )}

          {pages > 1 && (
            <div className="mt-12 text-center">
              <nav aria-label="Páginas" className="flex items-center justify-center gap-1.5 sm:gap-2">
                <Link href={pageHref(Math.max(1, page - 1))} aria-disabled={page === 1} aria-label="Página anterior" className={`mr-2 flex h-11 w-14 items-center justify-center rounded-full border border-black ${page === 1 ? "pointer-events-none opacity-30" : "hover:bg-black hover:text-white"}`}>
                  <Icon name="left" size={18} />
                </Link>
                {pageList(page, pages).map((n, i) =>
                  n === "…" ? (
                    <span key={`e${i}`} className="px-1 text-gray-text">…</span>
                  ) : (
                    <Link key={n} href={pageHref(n)} aria-current={n === page ? "page" : undefined} className={`flex h-11 w-11 items-center justify-center rounded-full text-[15px] font-semibold ${n === page ? "bg-black text-white" : "hover:bg-white"}`}>
                      {n}
                    </Link>
                  ),
                )}
                <Link href={pageHref(Math.min(pages, page + 1))} aria-disabled={page === pages} aria-label="Página siguiente" className={`ml-2 flex h-11 w-14 items-center justify-center rounded-full border border-black ${page === pages ? "pointer-events-none opacity-30" : "hover:bg-black hover:text-white"}`}>
                  <Icon name="right" size={18} />
                </Link>
              </nav>
              <p className="mt-4 text-[13px] text-gray-text">Mostrando resultados {from + 1}–{from + shown.length} de {total}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
