import type { Metadata } from "next";
import Link from "next/link";
import { DeleteButton, FeaturedToggle, StatusSelect } from "@/components/admin/RowControls";
import { adminListVehicles, adminSession } from "@/lib/admin-data";
import { BRANDS, getBranch } from "@/lib/catalog";
import { formatKm, formatPrice } from "@/lib/format";
import { STATUS_LABEL } from "@/lib/status";
import type { Vehicle, VehicleStatus } from "@/lib/types";

export const metadata: Metadata = { title: "Vehículos" };

type SP = Promise<Record<string, string | undefined>>;
const norm = (s: string) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");

export default async function AdminVehicles({ searchParams }: { searchParams: SP }) {
  const sp = await searchParams;
  const [all, session] = await Promise.all([adminListVehicles(), adminSession()]);
  const { q = "", cond = "", marca = "", estado = "" } = sp;

  const byCond = cond ? all.filter((v) => v.condition === cond) : all;
  const byBrand = marca ? byCond.filter((v) => (marca === "otras" ? !v.brandSlug : v.brandSlug === marca)) : byCond;
  const byQ = q
    ? byBrand.filter((v) => norm(q).split(/\s+/).every((t) => norm(`${v.make} ${v.model} ${v.version} ${v.year} ${v.id} ${v.color}`).includes(t)))
    : byBrand;
  const list = estado ? byQ.filter((v) => v.status === estado) : byQ;

  const count = (s?: VehicleStatus) => (s ? byQ.filter((v) => v.status === s).length : byQ.length);
  const link = (patch: Record<string, string>) => {
    const p = new URLSearchParams({ ...(q && { q }), ...(cond && { cond }), ...(marca && { marca }), ...(estado && { estado }), ...patch });
    for (const [k, v] of [...p]) if (!v) p.delete(k);
    const s = p.toString();
    return s ? `/admin?${s}` : "/admin";
  };

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[32px] font-extrabold leading-tight">Vehículos</h1>
          <p className="mt-1 text-gray-text">
            {all.filter((v) => v.condition === "0km").length} 0 km y {all.filter((v) => v.condition === "usado").length} usados cargados.
          </p>
        </div>
        <Link href="/admin/vehiculos/nuevo" className="btn btn-dark">+ Cargar vehículo</Link>
      </div>

      {sp.guardado && <p role="status" className="mt-5 rounded-[12px] bg-[#e3f6ea] px-4 py-3 text-[14px] font-semibold text-[#0f6b34]">Vehículo guardado. Los cambios ya están en la web.</p>}
      {sp.clave && <p role="status" className="mt-5 rounded-[12px] bg-[#e3f6ea] px-4 py-3 text-[14px] font-semibold text-[#0f6b34]">Contraseña actualizada.</p>}
      {sp.eliminado && <p role="status" className="mt-5 rounded-[12px] bg-[#f1f0ec] px-4 py-3 text-[14px] font-semibold">Vehículo eliminado.</p>}

      {/* Filtros */}
      <div className="mt-6 flex flex-wrap items-center gap-2">
        {[["", "Todos"], ["0km", "0 km"], ["usado", "Usados"]].map(([val, label]) => (
          <Link key={label} href={link({ cond: val })} className={`adm-chip ${cond === val ? "!border-black !bg-black text-white" : ""}`}>{label}</Link>
        ))}
        <form action="/admin" className="ml-auto flex w-full flex-wrap gap-2 sm:w-auto">
          {cond && <input type="hidden" name="cond" value={cond} />}
          {estado && <input type="hidden" name="estado" value={estado} />}
          <select name="marca" defaultValue={marca} aria-label="Marca" className="adm-input !h-10 !min-h-10 !w-auto !rounded-full">
            <option value="">Todas las marcas</option>
            {BRANDS.map((b) => <option key={b.slug} value={b.slug}>{b.name}</option>)}
            <option value="otras">Otras marcas (usados)</option>
          </select>
          <input name="q" defaultValue={q} placeholder="Buscar modelo, año o ref." aria-label="Buscar" className="adm-input !h-10 !min-h-10 min-w-0 flex-1 !rounded-full sm:w-64" />
          <button className="btn btn-outline !min-h-10 px-5">Filtrar</button>
        </form>
      </div>

      <div className="mt-5 flex gap-1 overflow-x-auto border-b border-black/10">
        {([undefined, "publicado", "reservado", "borrador", "vendido"] as (VehicleStatus | undefined)[]).map((s) => {
          const active = (estado || undefined) === s;
          return (
            <Link key={s ?? "todos"} href={link({ estado: s ?? "" })} className={`-mb-px whitespace-nowrap border-b-2 px-4 py-3 text-[14px] font-semibold ${active ? "border-black text-black" : "border-transparent text-gray-text hover:text-black"}`}>
              {s ? STATUS_LABEL[s] : "Todos"} <span className="ml-1 text-[12px] text-gray-text">{count(s)}</span>
            </Link>
          );
        })}
      </div>

      {/* Tabla */}
      <div className="mt-4 overflow-x-auto rounded-[16px] bg-white">
        <table className="w-full min-w-[980px] text-left text-[14px]">
          <thead className="text-[12px] uppercase tracking-[0.06em] text-gray-text">
            <tr className="border-b border-gray-line">
              <th className="px-4 py-3 font-bold">Vehículo</th>
              <th className="px-4 py-3 font-bold">Condición</th>
              <th className="px-4 py-3 font-bold">Precio</th>
              <th className="px-4 py-3 font-bold">Sucursal</th>
              <th className="px-4 py-3 font-bold">Estado</th>
              <th className="px-4 py-3 text-center font-bold">Destacado</th>
              <th className="px-4 py-3 text-right font-bold">Acciones</th>
            </tr>
          </thead>
          <tbody>
            {list.map((v) => <Row key={v.id} v={v} demo={session.demo} />)}
          </tbody>
        </table>
        {list.length === 0 && (
          <div className="px-6 py-14 text-center">
            <p className="font-bold">No hay vehículos con estos filtros.</p>
            <Link href="/admin" className="mt-2 inline-block text-[14px] font-semibold underline underline-offset-4">Ver todos</Link>
          </div>
        )}
      </div>
    </>
  );
}

function Row({ v, demo }: { v: Vehicle; demo: boolean }) {
  const branch = getBranch(v.branchId);
  const label = `${v.make} ${v.model}`;
  const visible = v.status === "publicado" || v.status === "reservado";
  return (
    <tr className="border-b border-gray-line last:border-0 hover:bg-[#fafaf8]">
      <td className="px-4 py-3">
        <Link href={`/admin/vehiculos/${v.id}`} className="flex items-center gap-3.5">
          <span className="block h-[54px] w-[72px] shrink-0 overflow-hidden rounded-[8px] bg-[#f1f0ec]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {v.photos[0] && <img src={v.photos[0]} alt="" className="h-full w-full object-cover" loading="lazy" />}
          </span>
          <span>
            <span className="block font-bold">{label}</span>
            <span className="block text-[13px] text-gray-text">{v.version || "—"} · Ref. {v.id}</span>
          </span>
        </Link>
      </td>
      <td className="px-4 py-3">
        <span className={`rounded-full px-2.5 py-1 text-[11px] font-bold ${v.condition === "0km" ? "bg-black text-white" : "bg-[#f1f0ec]"}`}>{v.condition === "0km" ? "0 KM" : "USADO"}</span>
        <span className="mt-1.5 block text-[13px] text-gray-text">{v.year}{v.condition === "usado" ? ` · ${formatKm(v.km)}` : ""}</span>
      </td>
      <td className="px-4 py-3 font-semibold">{formatPrice(v)}</td>
      <td className="px-4 py-3 text-[13px] text-graphite">{branch?.name ?? v.branchId}</td>
      <td className="px-4 py-3"><StatusSelect id={v.id} status={v.status} demo={demo} /></td>
      <td className="px-4 py-3"><div className="flex justify-center"><FeaturedToggle id={v.id} featured={v.featured} demo={demo} /></div></td>
      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-4">
          <Link href={`/admin/vehiculos/${v.id}`} className="text-[13px] font-semibold hover:underline">Editar</Link>
          {visible && <Link href={`/autos/${v.slug}`} target="_blank" className="text-[13px] font-semibold text-gray-text hover:text-black hover:underline">Ver ↗</Link>}
          <DeleteButton id={v.id} label={label} demo={demo} />
        </div>
      </td>
    </tr>
  );
}
