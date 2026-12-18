"use client";

import { useMemo, useState } from "react";
import { waLink } from "@/lib/format";
import { Icon } from "./icons";

const nf = new Intl.NumberFormat("es-AR", { maximumFractionDigits: 0 });
const digits = (s: string) => s.replace(/\D/g, "");

// Simulación con sistema francés (cuota fija). Es orientativa: las condiciones reales las confirma un asesor.
export default function FinanceCalculator({ price, currency, vehicleLabel }: { price: number | null; currency: "USD" | "ARS" | null; vehicleLabel: string }) {
  const [cur, setCur] = useState<"USD" | "ARS">(currency ?? "USD");
  const [precio, setPrecio] = useState(price ? String(price) : "");
  const [anticipo, setAnticipo] = useState(price ? String(Math.round(price * 0.3)) : "");
  const [plazo, setPlazo] = useState("36");
  const [tasa, setTasa] = useState("");
  const sym = cur === "USD" ? "US$" : "$";

  const r = useMemo(() => {
    const P = Number(precio) - Number(anticipo || 0);
    const n = Number(plazo);
    const t = Number(tasa.replace(",", "."));
    if (!Number(precio) || P <= 0 || !n || tasa === "" || !Number.isFinite(t) || t < 0) return null;
    const i = t / 100 / 12;
    const cuota = i === 0 ? P / n : (P * i) / (1 - Math.pow(1 + i, -n));
    return { cuota, total: cuota * n + Number(anticipo || 0), intereses: cuota * n - P, financiado: P };
  }, [precio, anticipo, plazo, tasa]);

  const field = "block rounded-[12px] border border-gray-line bg-white px-4 pb-2 pt-2.5 focus-within:border-black";
  const input = "w-full bg-transparent text-[15px] font-medium outline-none";
  const msg = r
    ? `Hola, simulé una financiación para el ${vehicleLabel}: precio ${sym} ${nf.format(Number(precio))}, anticipo ${sym} ${nf.format(Number(anticipo || 0))}, ${plazo} cuotas. ¿Qué opciones tienen?`
    : `Hola, quiero conocer las opciones de financiación para el ${vehicleLabel}.`;

  return (
    <div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className={`${field} flex items-end gap-2`}>
          <label className="flex-1">
            <span className="block text-[12px] text-gray-text">Precio del auto</span>
            <input inputMode="numeric" value={precio ? nf.format(Number(precio)) : ""} onChange={(e) => setPrecio(digits(e.target.value))} placeholder="Ej. 32.000" className={input} />
          </label>
          <select aria-label="Moneda" value={cur} onChange={(e) => setCur(e.target.value as "USD" | "ARS")} className="bg-transparent text-[14px] font-semibold outline-none">
            <option value="USD">US$</option>
            <option value="ARS">$</option>
          </select>
        </div>
        <label className={field}>
          <span className="block text-[12px] text-gray-text">Tasa nominal anual (%)</span>
          <input inputMode="decimal" value={tasa} onChange={(e) => setTasa(e.target.value.replace(/[^\d.,]/g, ""))} placeholder="La que te ofrezca el banco" className={input} />
        </label>
        <label className={field}>
          <span className="block text-[12px] text-gray-text">Anticipo ({sym})</span>
          <input inputMode="numeric" value={anticipo ? nf.format(Number(anticipo)) : ""} onChange={(e) => setAnticipo(digits(e.target.value))} placeholder="Ej. 10.000" className={input} />
        </label>
        <label className={`${field} relative`}>
          <span className="block text-[12px] text-gray-text">Plazo</span>
          <select value={plazo} onChange={(e) => setPlazo(e.target.value)} className={`${input} cursor-pointer appearance-none`}>
            {[12, 18, 24, 36, 48, 60].map((m) => <option key={m} value={m}>{m} cuotas</option>)}
          </select>
          <Icon name="right" size={16} className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 rotate-90" />
        </label>
      </div>

      <dl className="mt-5 grid gap-px overflow-hidden rounded-[12px] border border-gray-line bg-gray-line sm:grid-cols-3">
        {[
          { k: "Cuota mensual", v: r ? `${sym} ${nf.format(r.cuota)}` : "—", strong: true },
          { k: "Total a pagar", v: r ? `${sym} ${nf.format(r.total)}` : "—" },
          { k: "Intereses", v: r ? `${sym} ${nf.format(r.intereses)}` : "—" },
        ].map((x) => (
          <div key={x.k} className="bg-white px-4 py-3.5">
            <dt className="text-[12px] text-gray-text">{x.k}</dt>
            <dd className={`mt-0.5 ${x.strong ? "text-[22px] font-extrabold" : "text-[17px] font-bold"}`}>{x.v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-[13px] text-gray-text">
        Simulación orientativa con cuota fija. La tasa, los gastos y la aprobación dependen de la entidad financiera; un asesor te confirma las condiciones.
      </p>
      <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn-dark mt-5">
        Consultar esta financiación <Icon name="arrow" size={16} />
      </a>
    </div>
  );
}
