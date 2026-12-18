"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { Icon } from "./icons";

export type FacetOption = { value: string; label: string; count: number };

export interface Facets {
  marca: FacetOption[];
  modelo: FacetOption[];
  categoria: FacetOption[];
  combustible: FacetOption[];
  transmision: FacetOption[];
  sucursal: FacetOption[];
  years: number[];
}

const KM = [10000, 30000, 50000, 80000, 120000];
const nf = new Intl.NumberFormat("es-AR");

// Lee y escribe los filtros en la URL, así cada búsqueda se puede compartir.
export function useParamSetter() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();
  const write = (p: URLSearchParams) => {
    p.delete("pagina");
    start(() => router.replace(`${pathname}${p.size ? `?${p}` : ""}`, { scroll: false }));
  };
  const set = (key: string, value: string | null, extra?: Record<string, string | null>) => {
    const p = new URLSearchParams(sp.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    for (const [k, v] of Object.entries(extra ?? {})) v ? p.set(k, v) : p.delete(k);
    write(p);
  };
  const toggle = (key: string, value: string) => {
    const cur = (sp.get(key) ?? "").split(",").filter(Boolean);
    const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
    // Si cambia la marca, el modelo elegido puede dejar de existir.
    set(key, next.join(",") || null, key === "marca" ? { modelo: null } : undefined);
  };
  const clear = () => {
    const p = new URLSearchParams();
    const vista = sp.get("vista");
    if (vista) p.set("vista", vista);
    write(p);
  };
  return { sp, set, toggle, clear, pending };
}

function Section({ title, children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="border-b border-gray-line px-5 py-5 last:border-0">
      {title && <p className="mb-3 text-[17px] font-bold">{title}</p>}
      {children}
    </div>
  );
}

function BoxSelect({ label, value, onChange, children, disabled }: { label: string; value: string; onChange: (v: string) => void; children: React.ReactNode; disabled?: boolean }) {
  return (
    <label className={`relative block rounded-[12px] border border-gray-line bg-white px-4 pb-2 pt-2.5 focus-within:border-black ${disabled ? "opacity-50" : ""}`}>
      <span className="block text-[12px] text-gray-text">{label}</span>
      <select value={value} disabled={disabled} onChange={(e) => onChange(e.target.value)} className="w-full cursor-pointer appearance-none bg-transparent pr-6 text-[15px] font-medium outline-none disabled:cursor-default">
        {children}
      </select>
      <Icon name="right" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90 text-graphite" />
    </label>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3 text-[15px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span className="flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[5px] border border-gray-line bg-white text-white peer-checked:border-black peer-checked:bg-black peer-focus-visible:ring-2 peer-focus-visible:ring-bavarian">
        {checked && <Icon name="check" size={13} strokeWidth={2.4} />}
      </span>
      <span className="flex-1">
        {label}
        {count !== undefined && <span className="ml-1.5 text-[13px] text-gray-text">({count})</span>}
      </span>
    </label>
  );
}

function Panel({ facets }: { facets: Facets }) {
  const { sp, set, toggle, clear } = useParamSetter();
  const has = (k: string, v: string) => (sp.get(k) ?? "").split(",").includes(v);
  const [q, setQ] = useState(sp.get("q") ?? "");
  const [pMin, setPMin] = useState(sp.get("precioDesde") ?? "");
  const [pMax, setPMax] = useState(sp.get("precio") ?? "");
  useEffect(() => {
    setQ(sp.get("q") ?? "");
    setPMin(sp.get("precioDesde") ?? "");
    setPMax(sp.get("precio") ?? "");
  }, [sp]);
  const anyFilter = [...sp.keys()].some((k) => !["orden", "vista", "pagina"].includes(k));

  return (
    <div className="overflow-hidden rounded-[16px] border border-gray-line bg-white">
      <Section>
        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            set("q", q.trim() || null);
          }}
        >
          <label className="flex items-center gap-2 rounded-[12px] border border-gray-line px-4 focus-within:border-black">
            <Icon name="search" size={18} className="shrink-0 text-gray-text" />
            <span className="sr-only">Buscar por modelo o versión</span>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar modelo o versión" className="min-h-[52px] w-full bg-transparent text-[15px] outline-none" />
          </label>
        </form>
        <div className="mt-3">
          <BoxSelect label="Condición" value={sp.get("condicion") ?? ""} onChange={(v) => set("condicion", v || null)}>
            <option value="">0 km y usados</option>
            <option value="0km">0 km</option>
            <option value="usado">Usados</option>
          </BoxSelect>
        </div>
      </Section>

      <Section title="Tipo">
        {facets.categoria.map((o) => (
          <Check key={o.value} checked={has("categoria", o.value)} onChange={() => toggle("categoria", o.value)} label={o.label} count={o.count} />
        ))}
      </Section>

      <Section title="Marca">
        {facets.marca.map((o) => (
          <Check key={o.value} checked={has("marca", o.value)} onChange={() => toggle("marca", o.value)} label={o.label} count={o.count} />
        ))}
      </Section>

      <Section>
        <BoxSelect label="Modelo" value={sp.get("modelo") ?? ""} onChange={(v) => set("modelo", v || null)} disabled={!facets.modelo.length}>
          <option value="">Todos los modelos</option>
          {facets.modelo.map((o) => (
            <option key={o.value} value={o.value}>{o.label} ({o.count})</option>
          ))}
        </BoxSelect>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <BoxSelect label="Año desde" value={sp.get("anio") ?? ""} onChange={(v) => set("anio", v || null)}>
            <option value="">Todos</option>
            {facets.years.map((y) => <option key={y} value={y}>{y}</option>)}
          </BoxSelect>
          <BoxSelect label="Año hasta" value={sp.get("anioHasta") ?? ""} onChange={(v) => set("anioHasta", v || null)}>
            <option value="">Todos</option>
            {facets.years.map((y) => <option key={y} value={y}>{y}</option>)}
          </BoxSelect>
        </div>
        <div className="mt-3">
          <BoxSelect label="Kilómetros" value={sp.get("km") ?? ""} onChange={(v) => set("km", v || null)}>
            <option value="">Sin límite</option>
            {KM.map((k) => <option key={k} value={k}>Hasta {nf.format(k)} km</option>)}
          </BoxSelect>
        </div>
      </Section>

      <Section title="Precio">
        <form
          className="grid grid-cols-2 gap-3"
          onSubmit={(e) => {
            e.preventDefault();
            set("precioDesde", pMin.replace(/\D/g, "") || null, { precio: pMax.replace(/\D/g, "") || null });
          }}
        >
          {[
            { label: "Desde (US$)", v: pMin, s: setPMin },
            { label: "Hasta (US$)", v: pMax, s: setPMax },
          ].map((f) => (
            <label key={f.label} className="block rounded-[12px] border border-gray-line px-4 pb-2 pt-2.5 focus-within:border-black">
              <span className="block text-[12px] text-gray-text">{f.label}</span>
              <input
                inputMode="numeric"
                value={f.v ? nf.format(Number(f.v.replace(/\D/g, "")) || 0) : ""}
                onChange={(e) => f.s(e.target.value.replace(/\D/g, ""))}
                onBlur={(e) => e.currentTarget.form?.requestSubmit()}
                placeholder="—"
                className="w-full bg-transparent text-[15px] font-medium outline-none"
              />
            </label>
          ))}
          <button type="submit" className="sr-only">Aplicar precio</button>
        </form>
        <p className="mt-2 text-[12px] text-gray-text">Los autos con precio a consultar no entran en este filtro.</p>
      </Section>

      <Section title="Transmisión">
        {facets.transmision.map((o) => (
          <Check key={o.value} checked={sp.get("transmision") === o.value} onChange={() => set("transmision", sp.get("transmision") === o.value ? null : o.value)} label={o.label} count={o.count} />
        ))}
      </Section>

      <Section title="Combustible">
        {facets.combustible.map((o) => (
          <Check key={o.value} checked={has("combustible", o.value)} onChange={() => toggle("combustible", o.value)} label={o.label} count={o.count} />
        ))}
      </Section>

      <Section>
        <BoxSelect label="Showroom" value={sp.get("sucursal") ?? ""} onChange={(v) => set("sucursal", v || null)}>
          <option value="">Todos los showrooms</option>
          {facets.sucursal.map((o) => <option key={o.value} value={o.value}>{o.label} ({o.count})</option>)}
        </BoxSelect>
        {anyFilter && (
          <button type="button" onClick={clear} className="mt-4 text-[14px] font-semibold text-bavarian underline-offset-4 hover:underline">
            Limpiar filtros
          </button>
        )}
      </Section>
    </div>
  );
}

// Atajos de búsqueda en una fila desplazable, como chips.
const QUICK: { label: string; key: string; value: string; multi?: boolean }[] = [
  { label: "0 km", key: "condicion", value: "0km" },
  { label: "Usados", key: "condicion", value: "usado" },
  { label: "SUV", key: "categoria", value: "suv", multi: true },
  { label: "Híbridos y eléctricos", key: "categoria", value: "electrico", multi: true },
  { label: "Hatchback", key: "categoria", value: "hatchback", multi: true },
  { label: "Sedán", key: "categoria", value: "sedan", multi: true },
  { label: "Pick-up", key: "categoria", value: "pick-up", multi: true },
  { label: "Automático", key: "transmision", value: "automatica" },
  { label: "Híbrido", key: "combustible", value: "hibrido", multi: true },
  { label: "Eléctrico", key: "combustible", value: "electrico", multi: true },
  { label: "Desde 2022", key: "anio", value: "2022" },
  { label: "Hasta 50.000 km", key: "km", value: "50000" },
];

export function QuickChips() {
  const { sp, set, toggle } = useParamSetter();
  const ref = useRef<HTMLDivElement>(null);
  const active = (c: (typeof QUICK)[number]) => (c.multi ? (sp.get(c.key) ?? "").split(",").includes(c.value) : sp.get(c.key) === c.value);
  const scroll = (d: number) => ref.current?.scrollBy({ left: d * 280, behavior: "smooth" });
  return (
    <div className="relative flex items-center gap-2">
      <button type="button" onClick={() => scroll(-1)} aria-label="Ver atajos anteriores" className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white md:flex">
        <Icon name="left" size={18} />
      </button>
      <div ref={ref} className="flex gap-2 overflow-x-auto py-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {QUICK.map((c) => {
          const on = active(c);
          return (
            <button
              key={c.label}
              type="button"
              aria-pressed={on}
              onClick={() => (c.multi ? toggle(c.key, c.value) : set(c.key, on ? null : c.value))}
              className={`inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border px-4 text-[14px] font-semibold transition ${on ? "border-bavarian bg-bavarian text-white" : "border-gray-line bg-white hover:border-black"}`}
            >
              {c.label}
              {on && <Icon name="close" size={14} strokeWidth={2.2} />}
            </button>
          );
        })}
      </div>
      <button type="button" onClick={() => scroll(1)} aria-label="Ver más atajos" className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-full hover:bg-white md:flex">
        <Icon name="right" size={18} />
      </button>
    </div>
  );
}

export function SortSelect() {
  const { sp, set } = useParamSetter();
  return (
    <label className="relative flex items-center gap-1.5 text-[14px]">
      <span className="text-gray-text">Ordenar por</span>
      <select className="cursor-pointer appearance-none bg-transparent pr-5 font-semibold outline-none" value={sp.get("orden") ?? "destacados"} onChange={(e) => set("orden", e.target.value === "destacados" ? null : e.target.value)}>
        <option value="destacados">Destacados</option>
        <option value="anio-desc">Más nuevos</option>
        <option value="km-asc">Menos kilómetros</option>
        <option value="precio-asc">Menor precio</option>
        <option value="precio-desc">Mayor precio</option>
      </select>
      <Icon name="right" size={15} className="pointer-events-none absolute right-0 rotate-90" />
    </label>
  );
}

export function ViewToggle() {
  const { sp, set } = useParamSetter();
  const list = sp.get("vista") === "lista";
  return (
    <div className="flex rounded-full border border-gray-line bg-white p-1" role="group" aria-label="Vista">
      {[
        { v: null, icon: "grid" as const, l: "Ver en grilla", on: !list },
        { v: "lista", icon: "list" as const, l: "Ver en lista", on: list },
      ].map((b) => (
        <button key={b.l} type="button" aria-pressed={b.on} aria-label={b.l} onClick={() => set("vista", b.v)} className={`flex h-8 w-9 items-center justify-center rounded-full ${b.on ? "bg-black text-white" : "text-graphite hover:text-black"}`}>
          <Icon name={b.icon} size={16} />
        </button>
      ))}
    </div>
  );
}

export default function Filters({ facets, total }: { facets: Facets; total: number }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <aside className="hidden lg:block" aria-label="Filtros">
        <Panel facets={facets} />
      </aside>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline w-full bg-white lg:hidden">
        Filtrar
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative ml-auto flex h-full w-full max-w-[420px] flex-col bg-off-white">
            <div className="flex items-center justify-between border-b border-gray-line px-5 py-4">
              <p className="text-[18px] font-bold">Filtros</p>
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center" aria-label="Cerrar filtros">
                <Icon name="close" size={22} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">
              <Panel facets={facets} />
            </div>
            <div className="border-t border-gray-line p-5">
              <button onClick={() => setOpen(false)} className="btn btn-dark w-full">Ver {total} {total === 1 ? "auto" : "autos"}</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
