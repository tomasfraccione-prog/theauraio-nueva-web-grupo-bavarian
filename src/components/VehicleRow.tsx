import Link from "next/link";
import { FUEL_LABEL, TRANSMISSION_LABEL, getBranch } from "@/lib/catalog";
import { formatKm, formatPrice, vehicleWaText, visitWaText, waLink } from "@/lib/format";
import type { Vehicle } from "@/lib/types";
import SaveButton from "./SaveButton";
import VehicleBadges from "./VehicleBadges";
import VehiclePhoto from "./VehiclePhoto";
import { Icon, WhatsAppIcon } from "./icons";

// Tarjeta de lista: foto a la izquierda, datos al centro y precio con acciones a la derecha.
export default function VehicleRow({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const href = `/autos/${v.slug}`;
  const label = `${v.make} ${v.model}`;
  const branch = getBranch(v.branchId);
  const specs = [
    { icon: "gauge" as const, k: "Kilómetros", val: v.condition === "0km" ? "0 km" : formatKm(v.km) },
    { icon: "calendar" as const, k: "Año", val: String(v.year) },
    { icon: "fuel" as const, k: "Combustible", val: FUEL_LABEL[v.fuel] },
    { icon: "gear" as const, k: "Transmisión", val: TRANSMISSION_LABEL[v.transmission] },
  ];
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-[16px] border border-gray-line bg-white transition-shadow hover:shadow-[0_12px_32px_rgba(5,22,31,0.10)] md:flex-row">
      <div className="relative md:w-[34%] md:shrink-0 xl:w-[36%]">
        <VehiclePhoto src={v.photos[0]} alt="" category={v.category} priority={priority} label="Foto del stock" className="md:aspect-auto md:h-full md:min-h-[230px]" />
        <VehicleBadges v={v} />
        <div className="absolute right-3 top-3 md:hidden">
          <SaveButton id={v.id} label={label} />
        </div>
      </div>
      <div className="flex min-w-0 flex-1 flex-col gap-6 p-5 md:flex-row md:p-6">
        <div className="min-w-0 flex-1 md:border-r md:border-gray-line md:pr-6">
          <h3 className="text-[22px] font-bold leading-tight">
            <Link href={href} className="after:absolute after:inset-0 group-hover:underline group-hover:underline-offset-4">{label}</Link>
          </h3>
          <p className="mt-1 truncate text-[14px] text-gray-text">{[v.version, branch && `${branch.name} · ${branch.zone}`].filter(Boolean).join(" · ")}</p>
          <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 2xl:grid-cols-4">
            {specs.map((s) => (
              <div key={s.k} className="flex gap-2">
                <Icon name={s.icon} size={18} className="mt-0.5 shrink-0 text-graphite" />
                <div>
                  <dt className="text-[12px] text-gray-text">{s.k}</dt>
                  <dd className="text-[14px] font-semibold">{s.val}</dd>
                </div>
              </div>
            ))}
          </dl>
          {v.equipment.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {v.equipment.slice(0, 3).map((e) => (
                <li key={e} className="max-w-full truncate rounded-full border border-gray-line px-3 py-1.5 text-[13px]">{e}</li>
              ))}
            </ul>
          )}
        </div>
        <div className="flex flex-col gap-4 md:w-[196px] md:shrink-0 md:items-end md:text-right">
          <div className="hidden md:block">
            <SaveButton id={v.id} label={label} withText />
          </div>
          <div>
            <p className="text-[22px] font-extrabold leading-tight">{formatPrice(v)}</p>
            {v.financeable && (
              <a href={waLink(`${vehicleWaText(v)} Quiero conocer las opciones de financiación.`)} target="_blank" rel="noopener" className="relative z-10 mt-2 inline-block text-[13px] font-semibold text-bavarian underline-offset-4 hover:underline">
                Consultar financiación
              </a>
            )}
          </div>
          <div className="relative z-10 grid w-full gap-2 md:mt-auto">
            <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid min-h-10 px-3 text-[14px]" aria-label={`Consultar por WhatsApp sobre ${label}`}>
              <WhatsAppIcon size={16} /> Consultar
            </a>
            <div className="grid grid-cols-[auto_1fr] gap-2 [&>*]:px-3">
              <Link href={href} className="btn btn-dark min-h-10 px-4 text-[14px]">Ver</Link>
              <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-outline min-h-10 px-3 text-[14px]">Coordinar visita</a>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
