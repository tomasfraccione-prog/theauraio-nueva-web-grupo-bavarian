import { SAMPLE_VEHICLES } from "@/data/sample-vehicles";
import type { CategorySlug, Condition, Fuel, SortKey, Transmission, Vehicle, VehicleFilters } from "./types";

// Capa de datos. Hoy lee el stock de ejemplo; cuando exista el backoffice,
// estas funciones pasan a consultar Supabase sin cambiar las páginas.

async function source(): Promise<Vehicle[]> {
  return SAMPLE_VEHICLES.filter((v) => v.status === "publicado" || v.status === "reservado");
}

const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export function applyFilters(list: Vehicle[], f: VehicleFilters): Vehicle[] {
  let out = list.filter((v) => {
    if (f.condicion && v.condition !== f.condicion) return false;
    if (f.marca?.length && !f.marca.includes(norm(v.make).replace(/\s+/g, "-"))) return false;
    if (f.categoria?.length && !f.categoria.includes(v.category)) return false;
    if (f.combustible?.length && !f.combustible.includes(v.fuel)) return false;
    if (f.transmision && v.transmission !== f.transmision) return false;
    if (f.anioDesde && v.year < f.anioDesde) return false;
    if (f.kmHasta !== undefined && v.km > f.kmHasta) return false;
    if (f.precioHasta && (v.price === null || v.price > f.precioHasta)) return false;
    if (f.q) {
      const hay = norm(`${v.make} ${v.model} ${v.version} ${v.year}`);
      if (!norm(f.q).split(/\s+/).every((t) => hay.includes(t))) return false;
    }
    return true;
  });

  const sort: SortKey = f.orden ?? "destacados";
  const priced = (v: Vehicle) => v.price ?? Number.POSITIVE_INFINITY;
  out = [...out].sort((a, b) => {
    switch (sort) {
      case "precio-asc": return priced(a) - priced(b);
      case "precio-desc": return (b.price ?? -1) - (a.price ?? -1);
      case "km-asc": return a.km - b.km;
      case "anio-desc": return b.year - a.year || a.km - b.km;
      default: return Number(b.featured) - Number(a.featured) || +new Date(b.publishedAt) - +new Date(a.publishedAt);
    }
  });
  return out;
}

export async function getVehicles(filters: VehicleFilters = {}) {
  return applyFilters(await source(), filters);
}

export async function getAllVehicles() {
  return source();
}

export async function getVehicleBySlug(slug: string) {
  return (await source()).find((v) => v.slug === slug) ?? null;
}

export async function getSimilar(v: Vehicle, n = 3) {
  const all = await source();
  return all
    .filter((x) => x.id !== v.id)
    .map((x) => ({ x, s: (x.category === v.category ? 2 : 0) + (x.make === v.make ? 2 : 0) + (x.condition === v.condition ? 1 : 0) }))
    .sort((a, b) => b.s - a.s)
    .slice(0, n)
    .map((r) => r.x);
}

/** Marcas presentes en el stock (incluye las de usados), con conteo. */
export function makesWithCount(list: Vehicle[]) {
  const m = new Map<string, { slug: string; name: string; count: number }>();
  for (const v of list) {
    const slug = norm(v.make).replace(/\s+/g, "-");
    const e = m.get(slug) ?? { slug, name: v.make, count: 0 };
    e.count++;
    m.set(slug, e);
  }
  return [...m.values()].sort((a, b) => a.name.localeCompare(b.name));
}

// --- Parseo de filtros desde la URL ---------------------------------------

type SP = Record<string, string | string[] | undefined>;
const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
const many = (v: string | string[] | undefined) => (one(v) ? one(v)!.split(",").filter(Boolean) : undefined);
const num = (v: string | string[] | undefined) => {
  const n = Number(one(v));
  return Number.isFinite(n) && n > 0 ? n : undefined;
};

export function parseFilters(sp: SP): VehicleFilters {
  const condicion = one(sp.condicion);
  const transmision = one(sp.transmision);
  const orden = one(sp.orden);
  return {
    condicion: condicion === "0km" || condicion === "usado" ? (condicion as Condition) : undefined,
    marca: many(sp.marca),
    categoria: many(sp.categoria) as CategorySlug[] | undefined,
    combustible: many(sp.combustible) as Fuel[] | undefined,
    transmision: transmision === "automatica" || transmision === "manual" ? (transmision as Transmission) : undefined,
    anioDesde: num(sp.anio),
    kmHasta: num(sp.km),
    precioHasta: num(sp.precio),
    q: one(sp.q)?.trim() || undefined,
    orden: (["destacados", "precio-asc", "precio-desc", "km-asc", "anio-desc"].includes(orden ?? "") ? orden : undefined) as SortKey | undefined,
  };
}
