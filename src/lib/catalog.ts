import type { Branch, Brand, Category } from "./types";

// Datos institucionales. Direcciones tomadas de la presentación para Renault/Geely
// (rama renault-geely de bavarian-brochures). Lo marcado como `pending` falta validar.

export const SITE = {
  name: "Grupo Bavarian",
  years: "Más de 50 años",
  // TODO: número real de WhatsApp comercial.
  whatsapp: "5491100000000",
  domain: "grupobavarian.com.ar",
};

export const BRANDS: Brand[] = [
  {
    slug: "honda",
    logo: "/img/marcas/honda.webp",
    name: "Honda",
    dealerName: "Honda Bavarian",
    accent: "#CC0000",
    onAccent: "#FFFFFF",
    instagram: "honda.bavarian",
    heroImage: "/img/showrooms/honda-2.webp",
    tagline: "Concesionario oficial Honda con postventa propia en Barracas.",
  },
  {
    slug: "hyundai",
    logo: "/img/marcas/hyundai.webp",
    name: "Hyundai",
    dealerName: "Hyundai Guini",
    accent: "#002C5F",
    onAccent: "#FFFFFF",
    instagram: "hyundaiguini",
    heroImage: "/img/showrooms/hyundai-1.webp",
    tagline: "Hyundai en Puerto Madero y en La Recova de Posadas.",
  },
  {
    slug: "jetour",
    logo: "/img/marcas/jetour.webp",
    name: "Jetour",
    dealerName: "Jetour Guini",
    accent: "#4DFCFF",
    onAccent: "#111111",
    instagram: "jetourguini",
    heroImage: "/img/showrooms/jetour.webp",
    tagline: "Jetour en Puerto Madero y en La Recova de Posadas.",
  },
  {
    slug: "gac",
    logo: "/img/marcas/gac.webp",
    name: "GAC",
    dealerName: "GAC Guini",
    accent: "#EB0A1E",
    onAccent: "#FFFFFF",
    instagram: "gacguini",
    heroImage: "/img/showrooms/gac-2.webp",
    tagline: "SUV y eléctricos GAC en Puerto Madero.",
  },
  {
    slug: "dongfeng",
    logo: "/img/marcas/dongfeng.webp",
    name: "Dongfeng",
    dealerName: "Dongfeng Guini",
    accent: "#ED1C24",
    onAccent: "#FFFFFF",
    instagram: "dongfengguini",
    heroImage: "/img/showrooms/dongfeng.webp",
    tagline: "Dongfeng en Puerto Madero, sobre Juana Manso.",
  },
  {
    slug: "geely",
    logo: "/img/marcas/geely.webp",
    name: "Geely",
    dealerName: "Geely",
    // Geely todavía no tiene paleta definida: se usa el azul institucional.
    accent: "#173440",
    onAccent: "#FFFFFF",
    tagline: "La nueva marca del grupo.",
  },
];

export const BRANCHES: Branch[] = [
  { id: "honda-madero", name: "Honda Bavarian", brandSlug: "honda", kind: "ventas", street: "Av. Alicia Moreau de Justo 1960", zone: "Puerto Madero" },
  { id: "hyundai-madero", name: "Hyundai Guini", brandSlug: "hyundai", kind: "ventas", street: "Av. Alicia Moreau de Justo 1984", zone: "Puerto Madero" },
  { id: "hyundai-recova", name: "Hyundai Guini · La Recova", brandSlug: "hyundai", kind: "ventas", street: "Carlos Pellegrini 1528", zone: "Retiro" },
  { id: "gac-madero", name: "GAC Guini", brandSlug: "gac", kind: "ventas", street: "Av. Alicia Moreau de Justo 1996", zone: "Puerto Madero" },
  { id: "jetour-madero", name: "Jetour Guini", brandSlug: "jetour", kind: "ventas", street: "Av. Alicia Moreau de Justo 2020", zone: "Puerto Madero" },
  { id: "jetour-recova", name: "Jetour Guini · La Recova", brandSlug: "jetour", kind: "ventas", street: "Carlos Pellegrini 1526", zone: "Retiro" },
  { id: "dongfeng-madero", name: "Dongfeng Guini", brandSlug: "dongfeng", kind: "ventas", street: "Juana Manso 501", zone: "Puerto Madero" },
  { id: "geely-madero", name: "Geely", brandSlug: "geely", kind: "ventas", street: "Dirección a confirmar", zone: "Puerto Madero", pending: true },
  // Dirección tomada de las fotos de los usados (cartel "Usados Certificados" en el 1996). A confirmar.
  { id: "usados-madero", name: "Usados seleccionados", brandSlug: null, kind: "ventas", street: "Av. Alicia Moreau de Justo 1996", zone: "Puerto Madero" },
  { id: "honda-barracas", name: "Postventa Honda Bavarian", brandSlug: "honda", kind: "postventa", street: "General Hornos 930/940", zone: "Barracas", services: ["Servicios", "Repuestos", "Accesorios"] },
];

export const CATEGORIES: Category[] = [
  { slug: "suv", name: "SUV" },
  { slug: "pick-up", name: "Pick-up" },
  { slug: "sedan", name: "Sedán" },
  { slug: "hatchback", name: "Hatchback" },
  { slug: "electrico", name: "Híbridos y eléctricos" },
  { slug: "utilitario", name: "Utilitarios" },
];

export const FUEL_LABEL = { nafta: "Nafta", diesel: "Diésel", hibrido: "Híbrido", electrico: "Eléctrico" } as const;
export const TRANSMISSION_LABEL = { automatica: "Automática", manual: "Manual" } as const;

export const getBrand = (slug: string | null | undefined) => BRANDS.find((b) => b.slug === slug);
export const getBranch = (id: string) => BRANCHES.find((b) => b.id === id);
export const getCategory = (slug: string) => CATEGORIES.find((c) => c.slug === slug);

export const FAMILY = [
  { name: "León Guini", role: "El origen", photo: "/img/familia/leon.webp" },
  { name: "Héctor Guini", role: "Fundador", photo: "/img/familia/hector.webp" },
  { name: "Mauro Guini", role: "CEO", photo: "/img/familia/mauro.webp" },
];

// Reseñas reales de Google, tomadas de la presentación institucional.
export const REVIEWS = [
  { author: "Gustavo C.", photo: "/img/resenas/gustavo.webp", text: "Excelente experiencia con la compra de mi vehículo. Excelente la atención de Hernán Giraudo, acompañando todo el proceso y evacuando todas nuestras dudas." },
  { author: "Bruno C.", photo: "/img/resenas/bruno.webp", text: "Excelente atención de Flavio durante todo el proceso de compra. Me acompañó en cada paso e hizo que la experiencia de comprar el auto fuera sencilla y muy agradable. ¡Súper recomendable!" },
  { author: "Pablo R.", photo: "/img/resenas/pablo.webp", text: "Excelente atención de Edgardo, siempre predispuesto a responder las consultas. Cumplieron con el plazo de entrega del vehículo y se tomaron todo el tiempo que necesitamos para entender el funcionamiento de los nuevos comandos." },
  { author: "Christian R.", photo: "/img/resenas/christian.webp", text: "Una mención especial para Mauro, quien no solo me acompañó durante todo el camino sino que me brindó una atención personalizada. No solo cumplen con los tiempos sino que los mejoran. Se ve que son un grupo que trabaja realmente en equipo." },
  { author: "Adriana A.", photo: "/img/resenas/adriana.webp", text: "Destaco la atención de Henry, asesor de ventas, que nos asesoró en la compra del auto. Su amabilidad, paciencia y profesionalismo generó confianza en todo momento." },
  { author: "Claudia R.", photo: "/img/resenas/claudia.webp", text: "La atención fue excelente. Cumplieron con todos los plazos establecidos. El vendedor que me atendió, Maximiliano, fue muy paciente y explícito. Resolvió todas mis dudas y sinceramente me sentí muy cómoda." },
];
