import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/RowControls";
import VehicleForm from "@/components/admin/VehicleForm";
import { adminGetVehicle, adminSession } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Editar vehículo" };

export default async function EditVehicle({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  const [v, { demo }] = await Promise.all([Number.isInteger(id) ? adminGetVehicle(id) : null, adminSession()]);
  if (!v) notFound();
  const visible = v.status === "publicado" || v.status === "reservado";
  return (
    <>
      <Link href="/admin" className="text-[14px] font-semibold text-gray-text hover:text-black">← Vehículos</Link>
      <div className="mb-6 mt-2 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-[32px] font-extrabold leading-tight">{v.make} {v.model}</h1>
          <p className="text-gray-text">{v.version || "Sin versión"} · Ref. {v.id}</p>
        </div>
        <div className="flex items-center gap-5">
          {visible && <Link href={`/autos/${v.slug}`} target="_blank" className="text-[14px] font-semibold hover:underline">Ver en la web ↗</Link>}
          <DeleteButton id={v.id} label={`${v.make} ${v.model}`} demo={demo} className="!text-[14px]" />
        </div>
      </div>
      <VehicleForm v={v} demo={demo} />
    </>
  );
}
