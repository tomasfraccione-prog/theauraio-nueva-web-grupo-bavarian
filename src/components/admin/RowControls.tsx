"use client";
import { useRef } from "react";
import { deleteVehicle, setStatus, toggleFeatured } from "@/app/admin/actions";
import { STATUS_LABEL } from "@/lib/status";
import type { VehicleStatus } from "@/lib/types";


const STATUS_STYLE: Record<VehicleStatus, string> = {
  publicado: "bg-[#e3f6ea] text-[#0f6b34]",
  reservado: "bg-[#e6eef2] text-bavarian",
  borrador: "bg-[#f1f0ec] text-graphite",
  vendido: "bg-[#fde8e7] text-[#b42318]",
};

export function StatusSelect({ id, status, demo }: { id: number; status: VehicleStatus; demo: boolean }) {
  const ref = useRef<HTMLFormElement>(null);
  return (
    <form ref={ref} action={setStatus}>
      <input type="hidden" name="id" value={id} />
      <select
        name="status"
        defaultValue={status}
        aria-label="Estado"
        disabled={demo}
        onChange={() => ref.current?.requestSubmit()}
        className={`h-9 cursor-pointer appearance-none rounded-full border-0 px-3.5 text-[13px] font-bold disabled:cursor-default ${STATUS_STYLE[status]}`}
      >
        {(Object.keys(STATUS_LABEL) as VehicleStatus[]).map((s) => (
          <option key={s} value={s}>{STATUS_LABEL[s]}</option>
        ))}
      </select>
    </form>
  );
}

export function FeaturedToggle({ id, featured, demo }: { id: number; featured: boolean; demo: boolean }) {
  return (
    <form action={toggleFeatured}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="featured" value={String(!featured)} />
      <button
        disabled={demo}
        aria-pressed={featured}
        title={featured ? "Quitar de destacados" : "Marcar como destacado"}
        className={`flex h-9 w-9 items-center justify-center rounded-full text-[18px] transition ${featured ? "bg-black text-white" : "bg-[#f1f0ec] text-gray-text hover:text-black"} disabled:cursor-default`}
      >
        ★
      </button>
    </form>
  );
}

export function DeleteButton({ id, label, demo, className = "" }: { id: number; label: string; demo: boolean; className?: string }) {
  return (
    <form
      action={deleteVehicle}
      onSubmit={(e) => {
        if (!confirm(`¿Eliminar ${label}? Se borra de la web junto con sus fotos y no se puede deshacer.`)) e.preventDefault();
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button disabled={demo} className={`text-[13px] font-semibold text-[#b42318] hover:underline disabled:cursor-default disabled:opacity-40 ${className}`}>
        Eliminar
      </button>
    </form>
  );
}
