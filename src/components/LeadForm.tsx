"use client";

import { useState } from "react";
import { BRANDS } from "@/lib/catalog";
import { waLink } from "@/lib/format";

// Formulario corto del styleguide: nombre, teléfono y marca.
// En el prototipo arma el mensaje y abre WhatsApp. Con el backoffice,
// además guarda el lead en Supabase (tabla `leads`).

export default function LeadForm({ defaultBrand = "", vehicleRef, dark = false }: { defaultBrand?: string; vehicleRef?: string; dark?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [brand, setBrand] = useState(defaultBrand);
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const brandName = BRANDS.find((b) => b.slug === brand)?.name;
    const text = `Hola, soy ${name}. Mi teléfono es ${phone}.${brandName ? ` Me interesa ${brandName}.` : ""}${vehicleRef ? ` Consulto por ${vehicleRef}.` : ""} Quiero que me contacten.`;
    window.open(waLink(text), "_blank", "noopener");
    setSent(true);
  };

  const labelCls = `t-label mb-1.5 block text-[11px] ${dark ? "text-white/60" : "text-gray-text"}`;

  if (sent) {
    return (
      <div className={`rounded-[8px] p-6 ${dark ? "bg-white/5 text-white" : "bg-white"}`} role="status">
        <p className="text-[18px] font-bold">Gracias, {name.split(" ")[0]}.</p>
        <p className={`mt-2 ${dark ? "text-white/70" : "text-gray-text"}`}>Un asesor te va a escribir al {phone} para coordinar.</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className={`grid gap-4 rounded-[8px] p-6 ${dark ? "bg-white/5" : "bg-white"}`}>
      <label>
        <span className={labelCls}>Nombre</span>
        <input className="field" required autoComplete="name" placeholder="Tu nombre y apellido" value={name} onChange={(e) => setName(e.target.value)} />
      </label>
      <label>
        <span className={labelCls}>Teléfono</span>
        <input className="field" required type="tel" autoComplete="tel" inputMode="tel" placeholder="11 1234-5678" value={phone} onChange={(e) => setPhone(e.target.value)} />
      </label>
      <label>
        <span className={labelCls}>Marca de interés</span>
        <select className="field" value={brand} onChange={(e) => setBrand(e.target.value)}>
          <option value="">Elegí una marca</option>
          {BRANDS.map((b) => (
            <option key={b.slug} value={b.slug}>{b.name}</option>
          ))}
          <option value="usados">Usados</option>
        </select>
      </label>
      <button type="submit" className={`btn mt-1 justify-self-start ${dark ? "btn-light" : "btn-dark"}`}>Quiero que me contacten</button>
    </form>
  );
}
