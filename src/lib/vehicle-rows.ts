import { photoUrl } from "./supabase/config";
import type { CategorySlug, Condition, Currency, Fuel, Transmission, Vehicle, VehicleSpecs, VehicleStatus } from "./types";

// Conversión entre la tabla `vehicles` de Supabase y el tipo Vehicle del front.

export interface VehicleRow {
  id: number;
  slug: string;
  condition: Condition;
  make: string;
  brand_slug: string | null;
  model: string;
  version: string;
  year: number;
  km: number;
  price: number | string | null;
  currency: Currency | null;
  fuel: Fuel;
  transmission: Transmission;
  category: CategorySlug;
  color: string | null;
  branch_id: string;
  featured: boolean;
  financeable: boolean;
  status: VehicleStatus;
  specs: VehicleSpecs | null;
  equipment: string[] | null;
  description: string;
  published_at: string | null;
  created_at: string;
  vehicle_photos?: { path: string; sort_order: number }[];
}

export const VEHICLE_SELECT = "*, vehicle_photos(path, sort_order)";

export function rowToVehicle(r: VehicleRow): Vehicle {
  const photos = [...(r.vehicle_photos ?? [])].sort((a, b) => a.sort_order - b.sort_order).map((p) => p.path);
  return {
    id: r.id,
    slug: r.slug,
    condition: r.condition,
    make: r.make,
    brandSlug: r.brand_slug,
    model: r.model,
    version: r.version ?? "",
    year: r.year,
    km: r.km,
    price: r.price === null ? null : Number(r.price),
    currency: r.currency,
    fuel: r.fuel,
    transmission: r.transmission,
    category: r.category,
    color: r.color ?? "",
    branchId: r.branch_id,
    featured: r.featured,
    financeable: r.financeable,
    status: r.status,
    photos: photos.map(photoUrl),
    photoPaths: photos,
    specs: r.specs ?? {},
    equipment: r.equipment ?? [],
    description: r.description ?? "",
    publishedAt: r.published_at ?? r.created_at,
  };
}
