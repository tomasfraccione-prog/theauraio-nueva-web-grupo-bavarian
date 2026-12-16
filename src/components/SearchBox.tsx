"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Category } from "@/lib/types";

type Item = { c: "0km" | "usado"; m: string; k: string };

export default function SearchBox({
  items,
  makes,
  categories,
}: {
  items: Item[];
  makes: { slug: string; name: string }[];
  categories: Category[];
}) {
  const router = useRouter();
  const [cond, setCond] = useState<"" | "0km" | "usado">("");
  const [make, setMake] = useState("");
  const [cat, setCat] = useState("");

  const count = useMemo(
    () => items.filter((i) => (!cond || i.c === cond) && (!make || i.m === make) && (!cat || i.k === cat)).length,
    [items, cond, make, cat],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (cond) p.set("condicion", cond);
    if (make) p.set("marca", make);
    if (cat) p.set("categoria", cat);
    router.push(`/autos${p.size ? `?${p}` : ""}`);
  };

  const tabs: { v: typeof cond; label: string }[] = [
    { v: "", label: "Todos" },
    { v: "0km", label: "0 km" },
    { v: "usado", label: "Usados" },
  ];

  return (
    <form onSubmit={submit} role="search" aria-label="Buscar autos" className="rounded-[8px] bg-white p-5 text-black shadow-[0_20px_60px_rgba(5,22,31,0.25)] md:p-6">
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-[18px] font-bold">Buscá tu auto</h2>
        <p className="text-[13px] text-gray-text" aria-live="polite">
          {count} {count === 1 ? "auto disponible" : "autos disponibles"}
        </p>
      </div>
      <div className="mt-4 grid grid-cols-3 rounded-full bg-off-white p-1" role="radiogroup" aria-label="Condición">
        {tabs.map((t) => (
          <button
            key={t.label}
            type="button"
            role="radio"
            aria-checked={cond === t.v}
            onClick={() => setCond(t.v)}
            className={`min-h-10 rounded-full text-[14px] font-semibold transition ${cond === t.v ? "bg-black text-white" : "text-graphite hover:text-black"}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="t-label mb-1.5 block text-[11px] text-gray-text">Marca</span>
          <select className="field" value={make} onChange={(e) => setMake(e.target.value)}>
            <option value="">Todas las marcas</option>
            {makes.map((m) => (
              <option key={m.slug} value={m.slug}>{m.name}</option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="t-label mb-1.5 block text-[11px] text-gray-text">Tipo</span>
          <select className="field" value={cat} onChange={(e) => setCat(e.target.value)}>
            <option value="">Todos los tipos</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.name}</option>
            ))}
          </select>
        </label>
      </div>
      <button type="submit" className="btn btn-dark mt-4 w-full">
        Ver {count} {count === 1 ? "auto" : "autos"}
      </button>
    </form>
  );
}
