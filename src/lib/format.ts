import { SITE, getBranch } from "./catalog";
import type { Vehicle } from "./types";

const nf = new Intl.NumberFormat("es-AR");

export const formatKm = (km: number) => (km === 0 ? "0 km" : `${nf.format(km)} km`);

export function formatPrice(v: Pick<Vehicle, "price" | "currency">) {
  if (v.price === null || !v.currency) return "Consultá precio";
  return `${v.currency === "USD" ? "US$" : "$"} ${nf.format(v.price)}`;
}

export const vehicleTitle = (v: Vehicle) => `${v.make} ${v.model}`;

export function waLink(text: string) {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function vehicleWaText(v: Vehicle) {
  const branch = getBranch(v.branchId);
  return `Hola, me interesa el ${v.make} ${v.model} ${v.version} ${v.condition === "0km" ? "0 km" : v.year} (ref. ${v.id})${branch ? ` de ${branch.name}` : ""}. ¿Me pasan más información?`;
}

export function visitWaText(v: Vehicle) {
  const branch = getBranch(v.branchId);
  return `Hola, quiero coordinar una visita para ver el ${v.make} ${v.model} ${v.version} ${v.condition === "0km" ? "0 km" : v.year} (ref. ${v.id})${branch ? ` en ${branch.name}, ${branch.street}` : ""}. ¿Qué días y horarios tienen disponibles?`;
}
