"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, useTransition } from "react";

export type FacetOption = { value: string; label: string; count: number };

export interface Facets {
  marca: FacetOption[];
  categoria: FacetOption[];
  combustible: FacetOption[];
  years: number[];
}

const KM = [10000, 30000, 50000, 80000, 120000];
const PRICE = [15000, 20000, 25000, 30000, 40000];
const nf = new Intl.NumberFormat("es-AR");

function useParamSetter() {
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const [pending, start] = useTransition();
  const set = (key: string, value: string | null) => {
    const p = new URLSearchParams(sp.toString());
    if (value) p.set(key, value);
    else p.delete(key);
    start(() => router.replace(`${pathname}${p.size ? `?${p}` : ""}`, { scroll: false }));
  };
  const toggle = (key: string, value: string) => {
    const cur = (sp.get(key) ?? "").split(",").filter(Boolean);
    const next = cur.includes(value) ? cur.filter((x) => x !== value) : [...cur, value];
    set(key, next.join(",") || null);
  };
  const clear = () => start(() => router.replace(pathname, { scroll: false }));
  return { sp, set, toggle, clear, pending };
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <fieldset className="border-t border-gray-line py-5">
      <legend className="t-label float-left mb-3 w-full text-[11px] text-gray-text">{title}</legend>
      <div className="clear-both">{children}</div>
    </fieldset>
  );
}

function Check({ checked, onChange, label, count }: { checked: boolean; onChange: () => void; label: string; count?: number }) {
  return (
    <label className="flex min-h-9 cursor-pointer items-center gap-3 text-[15px]">
      <input type="checkbox" checked={checked} onChange={onChange} className="h-[18px] w-[18px] accent-black" />
      <span className="flex-1">{label}</span>
      {count !== undefined && <span className="text-[13px] text-gray-text">{count}</span>}
    </label>
  );
}

function Panel({ facets }: { facets: Facets }) {
  const { sp, set, toggle } = useParamSetter();
  const has = (k: string, v: string) => (sp.get(k) ?? "").split(",").includes(v);
  const [q, setQ] = useState(sp.get("q") ?? "");
  useEffect(() => setQ(sp.get("q") ?? ""), [sp]);

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          set("q", q.trim() || null);
        }}
        className="pb-5"
        role="search"
      >
        <label className="t-label mb-2 block text-[11px] text-gray-text" htmlFor="q">Buscar</label>
        <div className="flex gap-2">
          <input id="q" className="field" placeholder="Modelo o versión" value={q} onChange={(e) => setQ(e.target.value)} />
          <button className="btn btn-dark px-4" type="submit" aria-label="Buscar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </button>
        </div>
      </form>

      <Group title="Condición">
        <div className="grid grid-cols-3 rounded-full bg-white p-1">
          {[
            { v: "", l: "Todos" },
            { v: "0km", l: "0 km" },
            { v: "usado", l: "Usados" },
          ].map((o) => {
            const active = (sp.get("condicion") ?? "") === o.v;
            return (
              <button key={o.l} type="button" aria-pressed={active} onClick={() => set("condicion", o.v || null)} className={`min-h-9 rounded-full text-[14px] font-semibold ${active ? "bg-black text-white" : "text-graphite"}`}>
                {o.l}
              </button>
            );
          })}
        </div>
      </Group>

      <Group title="Marca">
        {facets.marca.map((o) => (
          <Check key={o.value} checked={has("marca", o.value)} onChange={() => toggle("marca", o.value)} label={o.label} count={o.count} />
        ))}
      </Group>

      <Group title="Tipo">
        {facets.categoria.map((o) => (
          <Check key={o.value} checked={has("categoria", o.value)} onChange={() => toggle("categoria", o.value)} label={o.label} count={o.count} />
        ))}
      </Group>

      <Group title="Combustible">
        {facets.combustible.map((o) => (
          <Check key={o.value} checked={has("combustible", o.value)} onChange={() => toggle("combustible", o.value)} label={o.label} count={o.count} />
        ))}
      </Group>

      <Group title="Transmisión">
        <select className="field" value={sp.get("transmision") ?? ""} onChange={(e) => set("transmision", e.target.value || null)} aria-label="Transmisión">
          <option value="">Indistinta</option>
          <option value="automatica">Automática</option>
          <option value="manual">Manual</option>
        </select>
      </Group>

      <Group title="Año desde">
        <select className="field" value={sp.get("anio") ?? ""} onChange={(e) => set("anio", e.target.value || null)} aria-label="Año desde">
          <option value="">Cualquier año</option>
          {facets.years.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      </Group>

      <Group title="Kilómetros (usados)">
        <select className="field" value={sp.get("km") ?? ""} onChange={(e) => set("km", e.target.value || null)} aria-label="Kilómetros hasta">
          <option value="">Sin límite</option>
          {KM.map((k) => (
            <option key={k} value={k}>Hasta {nf.format(k)} km</option>
          ))}
        </select>
      </Group>

      <Group title="Precio (usados)">
        <select className="field" value={sp.get("precio") ?? ""} onChange={(e) => set("precio", e.target.value || null)} aria-label="Precio hasta">
          <option value="">Sin límite</option>
          {PRICE.map((p) => (
            <option key={p} value={p}>Hasta US$ {nf.format(p)}</option>
          ))}
        </select>
      </Group>
    </div>
  );
}

export function SortSelect() {
  const { sp, set } = useParamSetter();
  return (
    <label className="flex items-center gap-2 text-[14px]">
      <span className="hidden text-gray-text sm:inline">Ordenar por</span>
      <select className="field min-h-10 w-auto py-0 text-[14px]" value={sp.get("orden") ?? "destacados"} onChange={(e) => set("orden", e.target.value === "destacados" ? null : e.target.value)} aria-label="Ordenar">
        <option value="destacados">Destacados</option>
        <option value="precio-asc">Menor precio</option>
        <option value="precio-desc">Mayor precio</option>
        <option value="km-asc">Menos kilómetros</option>
        <option value="anio-desc">Más nuevos</option>
      </select>
    </label>
  );
}

export function ActiveFilters({ labels }: { labels: Record<string, Record<string, string>> }) {
  const { sp, set, toggle, clear } = useParamSetter();
  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  for (const [k, v] of sp.entries()) {
    if (k === "orden") continue;
    if (["marca", "categoria", "combustible"].includes(k)) {
      v.split(",").filter(Boolean).forEach((x) => chips.push({ key: `${k}-${x}`, label: labels[k]?.[x] ?? x, onRemove: () => toggle(k, x) }));
    } else {
      const label =
        k === "condicion" ? (v === "0km" ? "0 km" : "Usados")
        : k === "transmision" ? (v === "manual" ? "Manual" : "Automática")
        : k === "anio" ? `Desde ${v}`
        : k === "km" ? `Hasta ${nf.format(+v)} km`
        : k === "precio" ? `Hasta US$ ${nf.format(+v)}`
        : k === "q" ? `“${v}”`
        : v;
      chips.push({ key: k, label, onRemove: () => set(k, null) });
    }
  }
  if (!chips.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2">
      {chips.map((c) => (
        <button key={c.key} onClick={c.onRemove} className="inline-flex min-h-9 items-center gap-2 rounded-full bg-white px-3.5 text-[13px] font-semibold hover:bg-black hover:text-white" aria-label={`Quitar filtro ${c.label}`}>
          {c.label} <span aria-hidden>×</span>
        </button>
      ))}
      <button onClick={clear} className="min-h-9 px-2 text-[13px] font-semibold underline underline-offset-4">Limpiar todo</button>
    </div>
  );
}

export default function Filters({ facets, total }: { facets: Facets; total: number }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <aside className="hidden lg:block" aria-label="Filtros">
        <Panel facets={facets} />
      </aside>
      <button type="button" onClick={() => setOpen(true)} className="btn btn-outline w-full lg:hidden">
        Filtrar
      </button>
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden" role="dialog" aria-modal="true" aria-label="Filtros">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="relative ml-auto flex h-full w-full max-w-[420px] flex-col bg-off-white">
            <div className="flex items-center justify-between border-b border-gray-line px-5 py-4">
              <p className="text-[18px] font-bold">Filtros</p>
              <button onClick={() => setOpen(false)} className="flex h-11 w-11 items-center justify-center text-2xl" aria-label="Cerrar filtros">×</button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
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
