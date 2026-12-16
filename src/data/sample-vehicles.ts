import type { CategorySlug, Condition, Currency, Fuel, Transmission, Vehicle, VehicleSpecs } from "@/lib/types";

// STOCK DE EJEMPLO para el prototipo.
// - 0 km: modelos de cada marca con la foto de referencia del Drive de Bavarian.
// - Usados: unidades reales de la acción Black Friday (fotos del Drive). Versiones y años
//   según el nombre de cada carpeta; km de ejemplo y precio a consultar.
// Todo se reemplaza por la carga real desde el backoffice (Supabase).

type Row = [
  condition: Condition,
  make: string,
  brandSlug: string | null,
  model: string,
  version: string,
  year: number,
  km: number,
  price: number | null,
  currency: Currency | null,
  fuel: Fuel,
  transmission: Transmission,
  category: CategorySlug,
  color: string,
  branchId: string,
  featured: boolean,
  photo: string | null,
  specs: VehicleSpecs,
];

const rows: Row[] = [
  // Honda
  ["0km", "Honda", "honda", "City Hatchback", "EXL", 2027, 0, null, null, "nafta", "automatica", "hatchback", "Rojo", "honda-madero", true, "honda-city-exl", { puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "City Hatchback", "Touring", 2027, 0, null, null, "nafta", "automatica", "hatchback", "Gris", "honda-madero", false, "honda-city-touring", { puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "HR-V", "EXL", 2026, 0, null, null, "nafta", "automatica", "suv", "Blanco", "honda-madero", false, "honda-hrv", { puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "ZR-V", "Touring", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "honda-madero", false, "honda-zrv", { puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "Civic", "Advanced Hybrid", 2026, 0, null, null, "hibrido", "automatica", "sedan", "Blanco", "honda-madero", false, "honda-civic", { puertas: 4, plazas: 5 }],
  ["0km", "Honda", "honda", "WR-V", "EXL", 2026, 0, null, null, "nafta", "automatica", "suv", "Azul", "honda-madero", false, "honda-wrv", { puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "CR-V", "Hybrid", 2026, 0, null, null, "hibrido", "automatica", "suv", "Azul", "honda-madero", false, "honda-crv", { puertas: 5, plazas: 5 }],
  // Hyundai
  ["0km", "Hyundai", "hyundai", "Tucson", "New Tucson", 2026, 0, null, null, "nafta", "automatica", "suv", "Plata", "hyundai-madero", true, "hyundai-tucson", { puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "Santa Fe", "Hybrid", 2026, 0, null, null, "hibrido", "automatica", "suv", "Bronce", "hyundai-madero", false, "hyundai-santafe", { puertas: 5, plazas: 7 }],
  ["0km", "Hyundai", "hyundai", "Creta", "Limited", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "hyundai-recova", false, "hyundai-creta", { puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "HB20", "Platinum", 2026, 0, null, null, "nafta", "automatica", "hatchback", "Azul", "hyundai-recova", false, "hyundai-hb20", { puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "HB20S", "Platinum", 2026, 0, null, null, "nafta", "automatica", "sedan", "Gris", "hyundai-madero", false, "hyundai-hb20s", { puertas: 4, plazas: 5 }],
  // Jetour
  ["0km", "Jetour", "jetour", "X70", "Plus", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "jetour-madero", true, "jetour-x70", { puertas: 5, plazas: 7 }],
  ["0km", "Jetour", "jetour", "X50", "", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "jetour-recova", false, "jetour-x50", { puertas: 5, plazas: 5 }],
  ["0km", "Jetour", "jetour", "T2", "i-DM", 2026, 0, null, null, "hibrido", "automatica", "suv", "Verde", "jetour-madero", false, null, { traccion: "4x4", puertas: 5, plazas: 5 }],
  // GAC
  ["0km", "GAC", "gac", "Aion UT", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Verde", "gac-madero", true, "gac-aion-ut", { puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "Aion V", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Beige", "gac-madero", false, "gac-aion-v", { puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "S7", "", 2026, 0, null, null, "hibrido", "automatica", "suv", "Gris", "gac-madero", false, "gac-s7", { puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "Emkoo", "Hybrid", 2026, 0, null, null, "hibrido", "automatica", "suv", "Celeste", "gac-madero", false, "gac-emkoo", { puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "GS8", "", 2026, 0, null, null, "nafta", "automatica", "suv", "Negro", "gac-madero", false, "gac-gs8", { puertas: 5, plazas: 7 }],
  // Dongfeng
  ["0km", "Dongfeng", "dongfeng", "Mage", "HEV", 2026, 0, null, null, "hibrido", "automatica", "suv", "Blanco", "dongfeng-madero", true, "dongfeng-mage", { puertas: 5, plazas: 5 }],
  ["0km", "Dongfeng", "dongfeng", "Huge", "HEV", 2026, 0, null, null, "hibrido", "automatica", "suv", "Azul", "dongfeng-madero", false, "dongfeng-huge", { puertas: 5, plazas: 5 }],
  ["0km", "Dongfeng", "dongfeng", "Box", "EV", 2026, 0, null, null, "electrico", "automatica", "electrico", "Blanco", "dongfeng-madero", false, "dongfeng-box", { puertas: 5, plazas: 5 }],
  // Geely
  ["0km", "Geely", "geely", "EX5", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Plata", "geely-madero", true, "geely-ex5", { puertas: 5, plazas: 5 }],
  // Usados (unidades de la acción Black Friday)
  ["usado", "RAM", null, "1500", "Laramie Night Edition", 2024, 18000, null, null, "nafta", "automatica", "pick-up", "Blanco", "usados-madero", true, "usado-ram-1500", { traccion: "4x4", puertas: 4, plazas: 5 }],
  ["usado", "Nissan", null, "Murano", "Exclusive", 2017, 89000, null, null, "nafta", "automatica", "suv", "Azul", "usados-madero", false, "usado-nissan-murano", { puertas: 5, plazas: 5 }],
  ["usado", "Jeep", null, "Compass", "Longitude 4x4", 2018, 76000, null, null, "nafta", "automatica", "suv", "Blanco", "usados-madero", false, "usado-jeep-compass", { traccion: "4x4", puertas: 5, plazas: 5 }],
  ["usado", "Hyundai", "hyundai", "Grand Santa Fe", "", 2018, 92000, null, null, "nafta", "automatica", "suv", "Plata", "usados-madero", false, "usado-hyundai-grand-santa-fe", { puertas: 5, plazas: 7 }],
  ["usado", "DS", null, "DS 3 Crossback", "So Chic", 2022, 34000, null, null, "nafta", "automatica", "suv", "Azul", "usados-madero", true, "usado-ds3", { puertas: 5, plazas: 5 }],
  ["usado", "Hyundai", "hyundai", "Creta", "GL Connect", 2018, 81000, null, null, "nafta", "automatica", "suv", "Gris", "usados-madero", false, "usado-hyundai-creta-connect", { puertas: 5, plazas: 5 }],
  ["usado", "Hyundai", "hyundai", "Tucson", "Style", 2018, 79000, null, null, "nafta", "automatica", "suv", "Blanco", "usados-madero", false, "usado-hyundai-tucson", { puertas: 5, plazas: 5 }],
  ["usado", "Hyundai", "hyundai", "Creta", "GL", 2018, 87000, null, null, "nafta", "manual", "suv", "Gris", "usados-madero", false, "usado-hyundai-creta-gl", { puertas: 5, plazas: 5 }],
  ["usado", "Ford", null, "Focus", "III SE", 2018, 95000, null, null, "nafta", "manual", "sedan", "Plata", "usados-madero", false, "usado-ford-focus", { puertas: 4, plazas: 5 }],
];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const EQUIPMENT = [
  "Climatizador automático",
  "Pantalla multimedia con Apple CarPlay y Android Auto",
  "Cámara de retroceso",
  "Sensores de estacionamiento",
  "Control de velocidad crucero",
  "Airbags frontales y laterales",
];

export const SAMPLE_VEHICLES: Vehicle[] = rows.map((r, i) => {
  const [condition, make, brandSlug, model, version, year, km, price, currency, fuel, transmission, category, color, branchId, featured, photo, specs] = r;
  const id = 101 + i;
  return {
    id,
    slug: `${slugify(`${make} ${model} ${version} ${condition === "0km" ? "0km" : ""} ${year}`)}-${id}`,
    condition,
    make,
    brandSlug,
    model,
    version,
    year,
    km,
    price,
    currency,
    fuel,
    transmission,
    category,
    color,
    branchId,
    featured,
    financeable: true,
    status: "publicado",
    photos: photo ? [`/img/autos/${photo}.webp`] : [],
    specs,
    equipment: EQUIPMENT,
    description:
      condition === "0km"
        ? `${make} ${model}${version ? ` ${version}` : ""} 0 km, disponible para ver y probar en el showroom.`
        : `${make} ${model}${version ? ` ${version}` : ""} ${year}, revisado por nuestro equipo y con la documentación al día.`,
    publishedAt: new Date(Date.UTC(2026, 11, 1 + (i % 15))).toISOString(),
  };
});
