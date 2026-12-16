"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Category } from "@/lib/types";

type Item = { c: "0km" | "usado"; m: string; k: string; t: string };

const norm = (x: string) => x.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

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
  const [q, setQ] = useState("");

  const count = useMemo(
    () => {
      const terms = norm(q).split(/\s+/).filter(Boolean);
      return items.filter(
        (i) => (!cond || i.c === cond) && (!make || i.m === make) && (!cat || i.k === cat) && terms.every((w) => i.t.includes(w)),
      ).length;
    },
    [items, cond, make, cat, q],
  );

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (cond) p.set("condicion", cond);
    if (make) p.set("marca", make);
    if (cat) p.set("categoria", cat);
    if (q.trim()) p.set("q", q.trim());
    router.push(`/autos${p.size ? `?${p}` : ""}`);
  };

  const tabs: { v: typeof cond; label: string }[] = [
    { v: "", label: "Todos" },
    { v: "0km", label: "0 km" },
    { v: "usado", label: "Usados" },
  ];

  return (
    <form onSubmit={submit} role="search" aria-label="Buscar autos" className="text-black">
      <div className="mb-3 flex items-center gap-2 rounded-full bg-white p-1.5 pl-5 shadow-[0_20px_60px_rgba(5,22,31,0.25)] focus-within:ring-2 focus-within:ring-white/70">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden className="shrink-0 text-gray-text"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
        <label htmlFor="hero-q" className="sr-only">Buscá por marca o modelo</label>
        <input
          id="hero-q"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Buscá marca o modelo: City, Tucson, X70…"
          className="min-h-11 w-full min-w-0 bg-transparent text-[16px] outline-none placeholder:text-gray-text"
          autoComplete="off"
        />
        <button type="submit" className="btn btn-dark shrink-0 px-5">Buscar</button>
      </div>
      <div className="rounded-[8px] bg-white p-5 shadow-[0_20px_60px_rgba(5,22,31,0.25)] md:p-6">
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
      </div>
    </form>
  );
}
