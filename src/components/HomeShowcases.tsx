"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import type { Brand, Category, CategorySlug, Vehicle } from "@/lib/types";
import VehicleCard from "./VehicleCard";
import { CategoryIcon, Icon } from "./icons";

// ---------------------------------------------------------------------------
// Buscador del hero: pestañas por condición y una barra con marca, modelo y tipo.

export type SearchItem = { c: "0km" | "usado"; m: string; mo: string; ml: string; k: string };

export function HeroSearch({ items, makes, categories }: { items: SearchItem[]; makes: { slug: string; name: string }[]; categories: Category[] }) {
  const router = useRouter();
  const [cond, setCond] = useState<"" | "0km" | "usado">("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [cat, setCat] = useState("");

  const inCond = items.filter((i) => !cond || i.c === cond);
  const models = useMemo(() => {
    const m = new Map<string, string>();
    inCond.filter((i) => !make || i.m === make).forEach((i) => m.set(i.mo, make ? i.ml.split(" ").slice(1).join(" ") || i.ml : i.ml));
    return [...m].sort((a, b) => a[1].localeCompare(b[1]));
  }, [inCond, make]);
  const count = inCond.filter((i) => (!make || i.m === make) && (!model || i.mo === model) && (!cat || i.k === cat)).length;
  const makesHere = makes.filter((mk) => inCond.some((i) => i.m === mk.slug));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const p = new URLSearchParams();
    if (cond) p.set("condicion", cond);
    if (make) p.set("marca", make);
    if (model) p.set("modelo", model);
    if (cat) p.set("categoria", cat);
    router.push(`/autos${p.size ? `?${p}` : ""}`);
  };

  const seg = "relative flex-1 px-5 py-2 md:py-0";
  const sel = "w-full cursor-pointer appearance-none bg-transparent pr-6 text-[15px] font-medium text-black outline-none";
  const chevron = <Icon name="right" size={16} className="pointer-events-none absolute right-5 top-1/2 -translate-y-1/2 rotate-90 text-graphite" />;

  return (
    <form onSubmit={submit} role="search" aria-label="Buscar autos">
      <div className="flex gap-6" role="tablist" aria-label="Condición">
        {[
          { v: "" as const, l: "Todos" },
          { v: "0km" as const, l: "0 km" },
          { v: "usado" as const, l: "Usados" },
        ].map((t) => (
          <button
            key={t.l}
            type="button"
            role="tab"
            aria-selected={cond === t.v}
            onClick={() => {
              setCond(t.v);
              setMake("");
              setModel("");
            }}
            className={`border-b-2 pb-2 text-[15px] font-semibold transition ${cond === t.v ? "border-white text-white" : "border-transparent text-white/65 hover:text-white"}`}
          >
            {t.l}
          </button>
        ))}
      </div>
      <div className="mt-4 flex flex-col divide-y divide-gray-line rounded-[24px] bg-white p-2 shadow-[0_24px_60px_rgba(5,22,31,0.35)] md:h-[68px] md:flex-row md:items-center md:divide-x md:divide-y-0 md:rounded-full md:p-1.5 md:pl-2">
        <label className={seg}>
          <span className="sr-only">Marca</span>
          <select value={make} onChange={(e) => { setMake(e.target.value); setModel(""); }} className={sel}>
            <option value="">Todas las marcas</option>
            {makesHere.map((m) => <option key={m.slug} value={m.slug}>{m.name}</option>)}
          </select>
          {chevron}
        </label>
        <label className={seg}>
          <span className="sr-only">Modelo</span>
          <select value={model} onChange={(e) => setModel(e.target.value)} className={sel}>
            <option value="">Todos los modelos</option>
            {models.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
          {chevron}
        </label>
        <label className={seg}>
          <span className="sr-only">Tipo</span>
          <select value={cat} onChange={(e) => setCat(e.target.value)} className={sel}>
            <option value="">Todos los tipos</option>
            {categories.map((c) => <option key={c.slug} value={c.slug}>{c.name}</option>)}
          </select>
          {chevron}
        </label>
        <div className="pt-2 md:pl-1.5 md:pt-0">
          <button className="btn btn-dark h-14 w-full whitespace-nowrap px-7 text-[15px] md:w-auto" type="submit">
            <Icon name="search" size={18} /> Buscar {count} {count === 1 ? "auto" : "autos"}
          </button>
        </div>
      </div>
    </form>
  );
}

// ---------------------------------------------------------------------------
// Pestañas por tipo de auto (se apoyan sobre el borde del hero) y grilla de los 0 km de ese tipo.

export function CategoryShowcase({ groups }: { groups: { cat: Category; vehicles: Vehicle[]; total: number }[] }) {
  const [active, setActive] = useState(groups[0]?.cat.slug);
  const g = groups.find((x) => x.cat.slug === active) ?? groups[0];
  if (!g) return null;
  const hasNew = g.vehicles.some((v) => v.condition === "0km");
  return (
    <section className="relative z-10">
      <div className="wrap">
        <div role="tablist" aria-label="Tipo de auto" className="-mt-12 flex overflow-x-auto rounded-[20px] bg-white shadow-[0_16px_40px_rgba(5,22,31,0.12)] [scrollbar-width:none] md:-mt-14 md:justify-center [&::-webkit-scrollbar]:hidden">
          {groups.map((x) => {
            const on = x.cat.slug === g.cat.slug;
            return (
              <button
                key={x.cat.slug}
                role="tab"
                aria-selected={on}
                onClick={() => setActive(x.cat.slug)}
                className={`flex min-w-[120px] shrink-0 items-center justify-center gap-2.5 border-b-2 px-5 py-5 text-[15px] font-semibold transition md:flex-1 md:py-6 ${on ? "border-black text-black" : "border-transparent text-gray-text hover:text-black"}`}
              >
                <CategoryIcon slug={x.cat.slug as CategorySlug} className="w-9" />
                {x.cat.name}
              </button>
            );
          })}
        </div>

        <div className="flex items-end justify-between gap-6 pt-12 md:pt-16">
          <h2 className="t-h2">
            {g.cat.name} {hasNew ? "0 km disponibles" : "disponibles"}
          </h2>
          <Link href={`/autos?categoria=${g.cat.slug}`} className="hidden shrink-0 items-center gap-1 text-[15px] font-semibold hover:underline md:inline-flex">
            Ver los {g.total} <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {g.vehicles.map((v, i) => <VehicleCard key={v.id} v={v} priority={i < 4} />)}
        </div>
        <Link href={`/autos?categoria=${g.cat.slug}`} className="btn btn-outline mt-6 w-full md:hidden">Ver los {g.total}</Link>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Bloque oscuro de marcas: pestañas por marca y carrusel con sus autos.

export function BrandShowcase({ brands }: { brands: { brand: Brand; vehicles: Vehicle[] }[] }) {
  const [active, setActive] = useState(brands[0]?.brand.slug);
  const [page, setPage] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const b = brands.find((x) => x.brand.slug === active) ?? brands[0];
  if (!b) return null;
  const pages = Math.max(1, Math.ceil(b.vehicles.length / 4));
  const move = (d: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth, behavior: "smooth" });
    setPage((p) => Math.min(pages - 1, Math.max(0, p + d)));
  };

  return (
    <section id="marcas" className="scroll-mt-24 bg-navy text-white">
      <div className="wrap py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <div>
            <p className="t-label text-white/55">Seis marcas, un mismo equipo</p>
            <h2 className="t-h2 mt-2">Nuestras marcas</h2>
          </div>
          <Link href={`/marcas/${b.brand.slug}`} className="hidden shrink-0 items-center gap-1 text-[15px] font-semibold text-white/85 hover:text-white md:inline-flex">
            Ver {b.brand.dealerName} <Icon name="arrow" size={16} />
          </Link>
        </div>
        <div role="tablist" aria-label="Marca" className="mt-6 flex gap-6 overflow-x-auto border-b border-white/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {brands.map((x) => {
            const on = x.brand.slug === b.brand.slug;
            return (
              <button
                key={x.brand.slug}
                role="tab"
                aria-selected={on}
                onClick={() => {
                  setActive(x.brand.slug);
                  setPage(0);
                  ref.current?.scrollTo({ left: 0 });
                }}
                className={`-mb-px shrink-0 border-b-2 pb-3 text-[15px] font-semibold transition ${on ? "border-white text-white" : "border-transparent text-white/55 hover:text-white"}`}
              >
                {x.brand.name}
              </button>
            );
          })}
        </div>
        <div ref={ref} className="-mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 [scrollbar-width:none] md:mx-0 md:scroll-px-0 md:px-0 [&::-webkit-scrollbar]:hidden">
          {b.vehicles.map((v) => (
            <div key={v.id} className="w-[82%] shrink-0 snap-start text-black sm:w-[46%] lg:w-[calc((100%-60px)/4)]">
              <VehicleCard v={v} />
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center gap-4">
          <button onClick={() => move(-1)} disabled={page === 0} aria-label="Anteriores" className="flex h-11 w-14 items-center justify-center rounded-full border border-white/50 hover:bg-white hover:text-black disabled:opacity-30">
            <Icon name="left" size={18} />
          </button>
          <span className="text-[14px] text-white/70">{page + 1} de {pages}</span>
          <button onClick={() => move(1)} disabled={page >= pages - 1} aria-label="Siguientes" className="flex h-11 w-14 items-center justify-center rounded-full border border-white/50 hover:bg-white hover:text-black disabled:opacity-30">
            <Icon name="right" size={18} />
          </button>
          <Link href={`/marcas/${b.brand.slug}`} className="ml-auto inline-flex items-center gap-1 text-[15px] font-semibold md:hidden">
            Ver marca <Icon name="arrow" size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------------------
// Reseñas: resumen a la izquierda y una reseña grande a la derecha.

export function ReviewsCarousel({ reviews }: { reviews: { author: string; photo: string; text: string }[] }) {
  const [i, setI] = useState(0);
  const r = reviews[i];
  const go = (d: number) => setI((x) => (x + d + reviews.length) % reviews.length);
  return (
    <section className="bg-white">
      <div className="wrap grid gap-10 py-16 md:py-24 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="t-h2">Lo que dicen nuestros clientes</h2>
          <p className="mt-8 text-[17px] font-bold">Excelente</p>
          <div className="mt-2 flex gap-1" aria-label="5 de 5 estrellas">
            {Array.from({ length: 5 }).map((_, k) => (
              <span key={k} className="flex h-8 w-8 items-center justify-center rounded-[6px] bg-black text-white"><Icon name="star" size={17} fill="currentColor" strokeWidth={0} /></span>
            ))}
          </div>
          <p className="mt-3 text-[14px] text-gray-text">Reseñas de Google de clientes que compraron en nuestros concesionarios.</p>
        </div>
        <div className="lg:col-span-7 lg:col-start-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-[13px] text-gray-text">
              <span className="flex gap-0.5 text-black">{Array.from({ length: 5 }).map((_, k) => <Icon key={k} name="star" size={14} fill="currentColor" strokeWidth={0} />)}</span>
              Google
            </div>
            <div className="flex gap-2">
              <button onClick={() => go(-1)} aria-label="Reseña anterior" className="flex h-11 w-14 items-center justify-center rounded-full border border-black hover:bg-black hover:text-white"><Icon name="left" size={18} /></button>
              <button onClick={() => go(1)} aria-label="Reseña siguiente" className="flex h-11 w-14 items-center justify-center rounded-full border border-gray-line hover:border-black"><Icon name="right" size={18} /></button>
            </div>
          </div>
          <p className="mt-4 text-[15px] font-bold">{r.author}</p>
          <blockquote className="mt-4 min-h-[150px] text-[20px] font-medium leading-relaxed md:text-[24px]" aria-live="polite">“{r.text}”</blockquote>
          <div className="mt-8 flex gap-3">
            {reviews.map((x, k) => (
              <button key={x.author} onClick={() => setI(k)} aria-label={`Reseña de ${x.author}`} aria-current={k === i} className={`rounded-full p-0.5 ring-2 transition ${k === i ? "ring-bavarian" : "ring-transparent opacity-60 hover:opacity-100"}`}>
                <Image src={x.photo} alt="" width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
