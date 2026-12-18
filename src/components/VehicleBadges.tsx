import type { Vehicle } from "@/lib/types";

export default function VehicleBadges({ v }: { v: Vehicle }) {
  return (
    <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
      <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${v.condition === "0km" ? "bg-black text-white" : "bg-white text-black"}`}>
        {v.condition === "0km" ? "0 KM" : "USADO"}
      </span>
      {v.featured && <span className="rounded-full bg-bavarian px-2.5 py-1 text-[11px] font-bold text-white">DESTACADO</span>}
      {v.status === "reservado" && <span className="rounded-full bg-navy px-2.5 py-1 text-[11px] font-bold text-white">RESERVADO</span>}
    </div>
  );
}
