import Link from "next/link";
import { FUEL_LABEL, TRANSMISSION_LABEL, getBranch } from "@/lib/catalog";
import { formatKm, formatPrice, vehicleWaText, visitWaText, waLink } from "@/lib/format";
import type { Vehicle } from "@/lib/types";
import VehiclePhoto from "./VehiclePhoto";
import { WhatsAppIcon } from "./icons";

export default function VehicleCard({ v, priority = false }: { v: Vehicle; priority?: boolean }) {
  const branch = getBranch(v.branchId);
  const href = `/autos/${v.slug}`;
  return (
    <article className="card relative flex flex-col transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]">
      <div className="relative">
        <VehiclePhoto src={v.photos[0]} alt="" category={v.category} priority={priority} label="Foto del stock" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${v.condition === "0km" ? "bg-black text-white" : "bg-white text-black"}`}>
            {v.condition === "0km" ? "0 KM" : "USADO"}
          </span>
          {v.status === "reservado" && <span className="rounded-full bg-bavarian px-2.5 py-1 text-[11px] font-bold text-white">RESERVADO</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="t-label text-gray-text">{v.make}</p>
        <h3 className="mt-1.5 text-[22px] font-extrabold leading-tight">
          <Link href={href} className="after:absolute after:inset-0">
            {v.model}
          </Link>
        </h3>
        {v.version && <p className="mt-1 text-[15px] text-gray-text">{v.version}</p>}
        <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-[14px] text-graphite">
          <li>{v.condition === "0km" ? "0 km" : v.year}</li>
          {v.condition === "usado" && <li>· {formatKm(v.km)}</li>}
          <li>· {TRANSMISSION_LABEL[v.transmission]}</li>
          <li>· {FUEL_LABEL[v.fuel]}</li>
        </ul>
        <div className="mt-auto pt-5">
          <p className="text-[20px] font-bold">{formatPrice(v)}</p>
          {branch && <p className="mt-1 text-[13px] text-gray-text">{branch.name} · {branch.zone}</p>}
          <div className="relative z-10 mt-4 grid grid-cols-[2fr_3fr] gap-2">
            <Link href={href} className="btn btn-dark px-3">Ver</Link>
            <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid px-3" aria-label={`Consultar por WhatsApp sobre ${v.make} ${v.model}`}>
              <WhatsAppIcon size={16} /> Consultar
            </a>
          </div>
          <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-outline relative z-10 mt-2 w-full px-3">
            Coordinar visita
          </a>
        </div>
      </div>
    </article>
  );
}
