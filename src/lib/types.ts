// Modelo de datos compartido por el front y el futuro backoffice.
// Refleja las tablas de supabase/schema.sql.

export type Condition = "0km" | "usado";
export type Fuel = "nafta" | "diesel" | "hibrido" | "electrico";
export type Transmission = "automatica" | "manual";
export type Currency = "USD" | "ARS";
export type VehicleStatus = "publicado" | "reservado" | "vendido" | "borrador";

export type CategorySlug =
  | "suv"
  | "pick-up"
  | "sedan"
  | "hatchback"
  | "utilitario"
  | "electrico";

export interface Category {
  slug: CategorySlug;
  name: string;
}

export interface Brand {
  slug: string;
  name: string;
  /** Lockup oficial según el styleguide: "Honda Bavarian", "Hyundai Guini"... */
  dealerName: string;
  /** Acento de marca: solo se usa dentro de su sección o landing. */
  accent: string;
  /** Color del texto sobre el acento. */
  onAccent: string;
  instagram?: string;
  heroImage?: string;
  /** Lockup oficial del styleguide (tile 2:1 con su fondo). */
  logo: string;
  tagline: string;
}

export interface Branch {
  id: string;
  name: string;
  brandSlug: string | null;
  kind: "ventas" | "postventa";
  street: string;
  zone: string;
  services?: string[];
  pending?: boolean;
}

export interface VehicleSpecs {
  motor?: string;
  potencia?: string;
  traccion?: string;
  puertas?: number;
  plazas?: number;
  autonomia?: string;
}

export interface Vehicle {
  id: number;
  slug: string;
  condition: Condition;
  /** Marca del vehículo. En usados puede ser cualquier marca. */
  make: string;
  /** Si es una de las marcas oficiales del grupo, su slug. */
  brandSlug: string | null;
  model: string;
  version: string;
  year: number;
  km: number;
  price: number | null;
  currency: Currency | null;
  fuel: Fuel;
  transmission: Transmission;
  category: CategorySlug;
  color: string;
  branchId: string;
  featured: boolean;
  financeable: boolean;
  status: VehicleStatus;
  /** URLs listas para mostrar. */
  photos: string[];
  /** Rutas tal como se guardan (Storage o /img/...). Las usa el backoffice. */
  photoPaths?: string[];
  specs: VehicleSpecs;
  equipment: string[];
  description: string;
  publishedAt: string;
}

export type SortKey = "destacados" | "precio-asc" | "precio-desc" | "km-asc" | "anio-desc";

export interface VehicleFilters {
  condicion?: Condition;
  marca?: string[];
  categoria?: CategorySlug[];
  combustible?: Fuel[];
  transmision?: Transmission;
  modelo?: string;
  anioDesde?: number;
  anioHasta?: number;
  kmHasta?: number;
  precioDesde?: number;
  precioHasta?: number;
  sucursal?: string;
  q?: string;
  orden?: SortKey;
}
