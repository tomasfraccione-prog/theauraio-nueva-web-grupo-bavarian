import type { CategorySlug, Condition, Currency, Fuel, Transmission, Vehicle, VehicleSpecs } from "@/lib/types";

// STOCK DE EJEMPLO para el prototipo. Modelos, versiones, km y precios son ilustrativos:
// se reemplazan por la carga real desde el backoffice (Supabase).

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
  specs: VehicleSpecs,
];

const rows: Row[] = [
  // 0 km
  ["0km", "Honda", "honda", "HR-V", "EXL CVT", 2026, 0, null, null, "nafta", "automatica", "suv", "Rojo", "honda-madero", true, { motor: "1.5 L", potencia: "121 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "City Hatchback", "EXL CVT", 2027, 0, null, null, "nafta", "automatica", "hatchback", "Gris", "honda-madero", true, { motor: "1.5 L", potencia: "121 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "WR-V", "EXL CVT", 2026, 0, null, null, "nafta", "automatica", "suv", "Blanco", "honda-madero", false, { motor: "1.5 L", potencia: "121 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Honda", "honda", "CR-V", "e:HEV Touring", 2026, 0, null, null, "hibrido", "automatica", "suv", "Negro", "honda-madero", false, { motor: "2.0 L híbrido", traccion: "Integral", puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "Tucson", "2.0 Safety", 2026, 0, null, null, "nafta", "automatica", "suv", "Azul", "hyundai-madero", true, { motor: "2.0 L", potencia: "156 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "Creta", "1.6 Safety Plus", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "hyundai-recova", false, { motor: "1.6 L", potencia: "123 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Hyundai", "hyundai", "Santa Fe", "Hybrid Ultimate", 2026, 0, null, null, "hibrido", "automatica", "suv", "Verde", "hyundai-madero", false, { motor: "1.6 T híbrido", traccion: "Integral", puertas: 5, plazas: 7 }],
  ["0km", "Hyundai", "hyundai", "Kona", "Hybrid", 2026, 0, null, null, "hibrido", "automatica", "electrico", "Blanco", "hyundai-madero", false, { motor: "1.6 L híbrido", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Jetour", "jetour", "X70", "Plus 1.6T Luxury", 2026, 0, null, null, "nafta", "automatica", "suv", "Gris", "jetour-madero", true, { motor: "1.6 T", potencia: "197 CV", traccion: "Delantera", puertas: 5, plazas: 7 }],
  ["0km", "Jetour", "jetour", "Dashing", "1.6T", 2026, 0, null, null, "nafta", "automatica", "suv", "Azul", "jetour-recova", false, { motor: "1.6 T", potencia: "197 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Jetour", "jetour", "T2", "2.0T 4WD", 2026, 0, null, null, "nafta", "automatica", "suv", "Verde", "jetour-madero", false, { motor: "2.0 T", potencia: "254 CV", traccion: "4x4", puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "Aion UT", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Bordó", "gac-madero", true, { autonomia: "430 km (CLTC)", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "GS3 Emzoom", "1.5T GL", 2026, 0, null, null, "nafta", "automatica", "suv", "Negro", "gac-madero", false, { motor: "1.5 T", potencia: "177 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "GAC", "gac", "Emkoo", "Hybrid", 2026, 0, null, null, "hibrido", "automatica", "suv", "Gris", "gac-madero", false, { motor: "2.0 T híbrido", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Dongfeng", "dongfeng", "Mage", "1.5T Premium", 2026, 0, null, null, "nafta", "automatica", "suv", "Blanco", "dongfeng-madero", false, { motor: "1.5 T", potencia: "181 CV", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Dongfeng", "dongfeng", "Rich 6", "2.3 TD 4x4", 2026, 0, null, null, "diesel", "manual", "pick-up", "Gris", "dongfeng-madero", false, { motor: "2.3 TD", traccion: "4x4", puertas: 4, plazas: 5 }],
  ["0km", "Dongfeng", "dongfeng", "Box", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Celeste", "dongfeng-madero", true, { autonomia: "310 km (CLTC)", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Geely", "geely", "Coolray", "1.5T Flagship", 2026, 0, null, null, "nafta", "automatica", "suv", "Rojo", "geely-madero", false, { motor: "1.5 T", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["0km", "Geely", "geely", "EX5", "Eléctrico", 2026, 0, null, null, "electrico", "automatica", "electrico", "Gris", "geely-madero", false, { traccion: "Delantera", puertas: 5, plazas: 5 }],
  // Usados seleccionados
  ["usado", "Honda", "honda", "Civic", "EXL 2.0 CVT", 2022, 38500, 27900, "USD", "nafta", "automatica", "sedan", "Gris", "honda-madero", true, { motor: "2.0 L", traccion: "Delantera", puertas: 4, plazas: 5 }],
  ["usado", "Honda", "honda", "HR-V", "EX CVT", 2021, 52000, 22500, "USD", "nafta", "automatica", "suv", "Blanco", "honda-madero", false, { motor: "1.8 L", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["usado", "Hyundai", "hyundai", "Tucson", "2.0 Style", 2023, 24000, 31500, "USD", "nafta", "automatica", "suv", "Negro", "hyundai-recova", true, { motor: "2.0 L", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["usado", "Toyota", null, "Corolla", "2.0 SEG CVT", 2022, 41000, 25900, "USD", "nafta", "automatica", "sedan", "Plata", "hyundai-madero", false, { motor: "2.0 L", traccion: "Delantera", puertas: 4, plazas: 5 }],
  ["usado", "Volkswagen", null, "Amarok", "V6 Extreme 4Motion", 2021, 68000, 39900, "USD", "diesel", "automatica", "pick-up", "Gris", "gac-madero", true, { motor: "3.0 V6 TDI", traccion: "4x4", puertas: 4, plazas: 5 }],
  ["usado", "Ford", null, "Ranger", "3.2 Limited 4x4", 2020, 89000, 29500, "USD", "diesel", "automatica", "pick-up", "Blanco", "jetour-madero", false, { motor: "3.2 TD", traccion: "4x4", puertas: 4, plazas: 5 }],
  ["usado", "Peugeot", null, "208", "1.6 Feline Tiptronic", 2022, 33000, 17900, "USD", "nafta", "automatica", "hatchback", "Azul", "dongfeng-madero", false, { motor: "1.6 L", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["usado", "Jetour", "jetour", "X70", "1.5T Comfort", 2024, 15000, 24900, "USD", "nafta", "automatica", "suv", "Gris", "jetour-recova", false, { motor: "1.5 T", traccion: "Delantera", puertas: 5, plazas: 7 }],
  ["usado", "Volkswagen", null, "Taos", "1.4 TSI Highline", 2023, 29000, 28500, "USD", "nafta", "automatica", "suv", "Rojo", "honda-madero", false, { motor: "1.4 TSI", traccion: "Delantera", puertas: 5, plazas: 5 }],
  ["usado", "Fiat", null, "Cronos", "1.3 Drive", 2021, 61000, 12900, "USD", "nafta", "manual", "sedan", "Gris", "hyundai-recova", false, { motor: "1.3 L", traccion: "Delantera", puertas: 4, plazas: 5 }],
  ["usado", "Renault", null, "Kangoo", "1.6 Confort 5A", 2021, 74000, 14500, "USD", "nafta", "manual", "utilitario", "Blanco", "gac-madero", false, { motor: "1.6 L", traccion: "Delantera", puertas: 5, plazas: 5 }],
];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const EQUIPMENT = [
  "Climatizador automático",
  "Pantalla multimedia con Apple CarPlay y Android Auto",
  "Cámara de retroceso",
  "Sensores de estacionamiento",
  "Control de velocidad crucero",
  "Seis airbags",
];

export const SAMPLE_VEHICLES: Vehicle[] = rows.map((r, i) => {
  const [condition, make, brandSlug, model, version, year, km, price, currency, fuel, transmission, category, color, branchId, featured, specs] = r;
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
    photos: [],
    specs,
    equipment: EQUIPMENT,
    description:
      condition === "0km"
        ? `${make} ${model} ${version} 0 km, disponible para ver y probar en el showroom.`
        : `${make} ${model} ${version} ${year}, revisado por nuestro equipo y con la documentación al día.`,
    publishedAt: new Date(Date.UTC(2026, 11, 1 + (i % 15))).toISOString(),
  };
});
