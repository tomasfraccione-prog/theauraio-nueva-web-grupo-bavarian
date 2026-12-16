"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { saveVehicle, type FormState } from "@/app/admin/actions";
import { BRANCHES, BRANDS, CATEGORIES, FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/catalog";
import type { Vehicle } from "@/lib/types";
import PhotoManager from "./PhotoManager";
import { STATUS_LABEL } from "@/lib/status";

const DEFAULT_EQUIPMENT = "";

export default function VehicleForm({ v, demo }: { v?: Vehicle; demo: boolean }) {
  const [state, action, pending] = useActionState<FormState, FormData>(saveVehicle, undefined);
  const [condition, setCondition] = useState(v?.condition ?? "0km");
  const [brandSlug, setBrandSlug] = useState(v ? v.brandSlug ?? "" : "honda");
  const [askPrice, setAskPrice] = useState(v ? v.price === null : true);
  const fe = state?.fieldErrors ?? {};
  const branches = BRANCHES.filter((b) => b.kind === "ventas");
  const brandBranches = brandSlug ? branches.filter((b) => b.brandSlug === brandSlug) : [];
  const branchOptions = condition === "usado" ? branches : brandBranches.length ? brandBranches : branches;

  const err = (k: string) => (fe[k] ? <span className="text-[13px] font-semibold text-[#b42318]">{fe[k]}</span> : null);
  const lbl = "grid gap-1.5 text-[14px] font-semibold";

  return (
    <form action={action} className="grid gap-6 lg:grid-cols-[1fr_340px]" noValidate>
      {v && <input type="hidden" name="id" value={v.id} />}

      <div className="grid gap-6">
        <section className="adm-card grid gap-5">
          <h2 className="text-[18px] font-extrabold">Datos del vehículo</h2>
          <fieldset className="flex flex-wrap gap-2">
            <legend className="mb-2 text-[14px] font-semibold">Condición</legend>
            {(["0km", "usado"] as const).map((c) => (
              <label key={c} className="adm-chip">
                <input type="radio" name="condition" value={c} checked={condition === c} onChange={() => { setCondition(c); if (c === "0km" && !brandSlug) setBrandSlug("honda"); }} className="sr-only" />
                {c === "0km" ? "0 km" : "Usado"}
              </label>
            ))}
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <label className={lbl}>
              Marca
              <select name="brand_slug" value={brandSlug} onChange={(e) => setBrandSlug(e.target.value)} className="adm-input" aria-invalid={!!fe.brand_slug}>
                {BRANDS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
                {condition === "usado" && <option value="">Otra marca</option>}
              </select>
              {err("brand_slug")}
            </label>
            {condition === "usado" && !brandSlug && (
              <label className={lbl}>
                Nombre de la marca
                <input name="make" defaultValue={v && !v.brandSlug ? v.make : ""} placeholder="Volkswagen, Toyota…" className="adm-input" aria-invalid={!!fe.make} />
                {err("make")}
              </label>
            )}
            <label className={lbl}>
              Modelo
              <input name="model" defaultValue={v?.model} placeholder="City Hatchback" className="adm-input" aria-invalid={!!fe.model} />
              {err("model")}
            </label>
            <label className={lbl}>
              Versión
              <input name="version" defaultValue={v?.version} placeholder="EXL" className="adm-input" />
            </label>
            <label className={lbl}>
              Año
              <input name="year" type="number" inputMode="numeric" defaultValue={v?.year ?? new Date().getFullYear() + 1} className="adm-input" aria-invalid={!!fe.year} />
              {err("year")}
            </label>
            {condition === "usado" && (
              <label className={lbl}>
                Kilómetros
                <input name="km" inputMode="numeric" defaultValue={v?.condition === "usado" ? v.km : ""} placeholder="45000" className="adm-input" aria-invalid={!!fe.km} />
                {err("km")}
              </label>
            )}
            <label className={lbl}>
              Tipo
              <select name="category" defaultValue={v?.category ?? "suv"} className="adm-input" aria-invalid={!!fe.category}>
                {CATEGORIES.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
              </select>
              {err("category")}
            </label>
            <label className={lbl}>
              Combustible
              <select name="fuel" defaultValue={v?.fuel ?? "nafta"} className="adm-input">
                {Object.entries(FUEL_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <label className={lbl}>
              Transmisión
              <select name="transmission" defaultValue={v?.transmission ?? "automatica"} className="adm-input">
                {Object.entries(TRANSMISSION_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
              </select>
            </label>
            <label className={lbl}>
              Color
              <input name="color" defaultValue={v?.color} placeholder="Blanco perla" className="adm-input" />
            </label>
          </div>
        </section>

        <section className="adm-card grid gap-4">
          <h2 className="text-[18px] font-extrabold">Fotos</h2>
          <PhotoManager initial={v?.photoPaths ?? []} demo={demo} />
        </section>

        <section className="adm-card grid gap-5">
          <h2 className="text-[18px] font-extrabold">Ficha técnica</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {[["motor", "Motor", "1.5 turbo"], ["potencia", "Potencia", "177 CV"], ["traccion", "Tracción", "4x2"], ["autonomia", "Autonomía", "500 km"]].map(([k, l, ph]) => (
              <label key={k} className={lbl}>
                {l}
                <input name={`spec_${k}`} defaultValue={(v?.specs as Record<string, string | number> | undefined)?.[k] ?? ""} placeholder={ph} className="adm-input" />
              </label>
            ))}
            <label className={lbl}>
              Puertas
              <input name="spec_puertas" type="number" defaultValue={v?.specs.puertas ?? ""} className="adm-input" />
            </label>
            <label className={lbl}>
              Plazas
              <input name="spec_plazas" type="number" defaultValue={v?.specs.plazas ?? ""} className="adm-input" />
            </label>
          </div>
          <label className={lbl}>
            Equipamiento destacado <span className="font-medium text-gray-text">Uno por línea</span>
            <textarea name="equipment" defaultValue={v?.equipment.join("\n") ?? DEFAULT_EQUIPMENT} className="adm-input" />
          </label>
          <label className={lbl}>
            Descripción
            <textarea name="description" defaultValue={v?.description} placeholder="Lo que tiene que saber quien mira la ficha." className="adm-input" />
          </label>
        </section>
      </div>

      {/* Columna derecha */}
      <aside className="grid content-start gap-6 lg:sticky lg:top-24">
        <section className="adm-card grid gap-4">
          <h2 className="text-[18px] font-extrabold">Publicación</h2>
          <label className={lbl}>
            Estado
            <select name="status" defaultValue={v?.status ?? "publicado"} className="adm-input">
              {Object.entries(STATUS_LABEL).map(([k, l]) => <option key={k} value={k}>{l}</option>)}
            </select>
          </label>
          <label className={lbl}>
            Sucursal
            <select name="branch_id" defaultValue={v?.branchId} key={`${condition}-${brandSlug}`} className="adm-input" aria-invalid={!!fe.branch_id}>
              {branchOptions.map((b) => <option key={b.id} value={b.id}>{b.name} · {b.zone}</option>)}
            </select>
            {err("branch_id")}
          </label>
          <label className="flex items-center gap-2.5 text-[14px] font-semibold">
            <input type="checkbox" name="featured" defaultChecked={v?.featured} className="h-4 w-4 accent-black" /> Destacado en la home
          </label>
          <label className="flex items-center gap-2.5 text-[14px] font-semibold">
            <input type="checkbox" name="financeable" defaultChecked={v?.financeable ?? true} className="h-4 w-4 accent-black" /> Acepta financiación
          </label>
        </section>

        <section className="adm-card grid gap-4">
          <h2 className="text-[18px] font-extrabold">Precio</h2>
          <label className="flex items-center gap-2.5 text-[14px] font-semibold">
            <input type="checkbox" name="ask_price" checked={askPrice} onChange={(e) => setAskPrice(e.target.checked)} className="h-4 w-4 accent-black" />
            Mostrar «Consultá precio»
          </label>
          {!askPrice && (
            <div className="grid grid-cols-[96px_1fr] gap-2">
              <select name="currency" defaultValue={v?.currency ?? "USD"} aria-label="Moneda" className="adm-input">
                <option value="USD">US$</option>
                <option value="ARS">$</option>
              </select>
              <input name="price" inputMode="numeric" defaultValue={v?.price ?? ""} placeholder="32500" aria-label="Precio" className="adm-input" aria-invalid={!!fe.price} />
            </div>
          )}
          {err("price")}
        </section>

        <div className="grid gap-2">
          {state?.error && <p role="alert" className="rounded-[12px] bg-[#fde8e7] px-4 py-3 text-[14px] font-semibold text-[#b42318]">{state.error}</p>}
          <button disabled={pending} className="btn btn-dark w-full disabled:opacity-60">{pending ? "Guardando…" : v ? "Guardar cambios" : "Cargar vehículo"}</button>
          <Link href="/admin" className="btn btn-outline w-full">Cancelar</Link>
        </div>
      </aside>
    </form>
  );
}
