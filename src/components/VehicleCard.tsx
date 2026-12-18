import Link from "next/link";
import { FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/catalog";
import { formatKm, formatPrice, vehicleWaText, visitWaText, waLink } from "@/lib/format";
import type { Vehicle } from "@/lib/types";
import SaveButton from "./SaveButton";
import VehicleBadges from "./VehicleBadges";
import VehiclePhoto from "./VehiclePhoto";
import { Icon, WhatsAppIcon } from "./icons";

// Tarjeta de grilla: foto, título, tres datos clave, precio y acciones.
export default function VehicleCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const href = `/autos/${v.slug}`;
  const label = `${v.make} ${v.model}`;
  const specs = [
    { icon: "gauge" as const, text: v.condition === "0km" ? "0 km" : formatKm(v.km) },
    { icon: "fuel" as const, text: FUEL_LABEL[v.fuel] },
    { icon: "gear" as const, text: TRANSMISSION_LABEL[v.transmission] },
  ];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[16px] border border-gray-line bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(5,22,31,0.10)]">
      <div className="relative overflow-hidden">
        <VehiclePhoto src={v.photos[0]} alt="" category={v.category} priority={priority} label="Foto del stock" className="transition duration-500 group-hover:scale-[1.03]" />
        <VehicleBadges v={v} />
        <div className="absolute right-3 top-3">
          <SaveButton id={v.id} label={label} />
        </div>
      </div>
      <div className="flex flex-1 flex-col px-5 pb-5 pt-4">
        <h3 className="text-[18px] font-bold leading-snug">
          <Link href={href} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">
            {v.make} {v.model}
          </Link>
        </h3>
        <p className="mt-0.5 truncate text-[14px] text-gray-text">
          {[v.version, v.condition === "0km" ? `${v.year} · 0 km` : String(v.year)].filter(Boolean).join(" · ")}
        </p>
        <ul className="mt-4 grid grid-cols-3 border-y border-gray-line py-3.5 text-center text-[13px] text-graphite">
          {specs.map((s) => (
            <li key={s.icon} className="flex flex-col items-center gap-1.5">
              <Icon name={s.icon} size={18} />
              <span className="leading-tight">{s.text}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex items-end justify-between gap-3">
          <p className="text-[20px] font-extrabold leading-none">{formatPrice(v)}</p>
          <span className="inline-flex items-center gap-1 text-[14px] font-semibold text-bavarian" aria-hidden>
            Ver <Icon name="arrow" size={15} />
          </span>
        </div>
        <div className="relative z-10 mt-4 grid grid-cols-[1fr_auto] gap-2">
          <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid min-h-10 px-3 text-[14px]" aria-label={`Consultar por WhatsApp sobre ${label}`}>
            <WhatsAppIcon size={16} /> Consultar
          </a>
          <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-outline min-h-10 px-3.5 text-[14px]" aria-label={`Coordinar visita para ver el ${label}`}>
            Coordinar visita
          </a>
        </div>
      </div>
    </article>
  );
}
