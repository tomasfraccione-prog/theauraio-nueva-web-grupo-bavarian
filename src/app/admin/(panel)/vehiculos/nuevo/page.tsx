import type { Metadata } from "next";
import Link from "next/link";
import VehicleForm from "@/components/admin/VehicleForm";
import { adminSession } from "@/lib/admin-data";

export const metadata: Metadata = { title: "Cargar vehículo" };

export default async function NewVehicle() {
  const { demo } = await adminSession();
  return (
    <>
      <Link href="/admin" className="text-[14px] font-semibold text-gray-text hover:text-black">← Vehículos</Link>
      <h1 className="mb-6 mt-2 text-[32px] font-extrabold leading-tight">Cargar vehículo</h1>
      <VehicleForm demo={demo} />
    </>
  );
}
