"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { FUEL_LABEL, TRANSMISSION_LABEL } from "@/lib/catalog";
import { formatKm, formatPrice, vehicleWaText, visitWaText, waLink } from "@/lib/format";
import type { Vehicle } from "@/lib/types";
import { WhatsAppIcon } from "./icons";

export type FeaturedItem = { vehicle: Vehicle; image: string; brandName: string };

export default function FeaturedMonth({ items }: { items: FeaturedItem[] }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);

  useEffect(() => {
    if (n < 2) return;
    const t = window.setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => window.clearInterval(t);
  }, [n]);

  if (!n) return null;
  const { vehicle: v, image, brandName } = items[i];
  const chips = [v.condition === "0km" ? String(v.year) : String(v.year), formatKm(v.km), TRANSMISSION_LABEL[v.transmission], FUEL_LABEL[v.fuel]];

  return (
    <section aria-labelledby="destacado-mes" className="bg-off-white">
      <div className="wrap pb-6 pt-14 md:pt-20">
        <div className="flex items-end justify-between gap-4">
          <h2 id="destacado-mes" className="t-h2">Destacado del mes</h2>
          {n > 1 && <p className="text-[14px] text-gray-text">{String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}</p>}
        </div>

        <article className="relative mt-6 overflow-hidden rounded-[24px] bg-black text-white">
          <div className="relative aspect-[4/3] md:aspect-[16/8]">
            <Image src={image} alt={`${v.make} ${v.model} ${v.version}`} fill priority sizes="(min-width: 1280px) 1248px, 100vw" className="object-cover object-right" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent md:bg-gradient-to-r md:from-black md:via-black/70 md:to-transparent" />
          </div>

          <div className="relative -mt-24 p-6 md:absolute md:inset-y-0 md:left-0 md:mt-0 md:flex md:w-[55%] md:flex-col md:justify-center md:p-14">
            <span className="inline-flex items-center gap-1.5 self-start rounded-full bg-white px-3 py-1.5 text-[12px] font-bold text-black">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="m12 2 2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" /></svg>
              DESTACADO DEL MES
            </span>
            <p className="t-label mt-6 text-white/60">{brandName}</p>
            <h3 className="mt-2 text-[40px] font-extrabold leading-none md:text-[64px]">{v.model}</h3>
            {v.version && <p className="mt-2 text-[20px] text-white/80 md:text-[24px]">{v.version}</p>}
            <ul className="mt-6 flex flex-wrap gap-2">
              {chips.map((c) => (
                <li key={c} className="rounded-full border border-white/25 px-3.5 py-1.5 text-[14px] font-semibold">{c}</li>
              ))}
            </ul>
            <p className="mt-6 text-[28px] font-extrabold md:text-[36px]">{formatPrice(v)}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink(vehicleWaText(v))} target="_blank" rel="noopener" className="btn btn-wa-solid px-6">
                <WhatsAppIcon /> Consultar por WhatsApp
              </a>
              <a href={waLink(visitWaText(v))} target="_blank" rel="noopener" className="btn btn-outline-light">Coordinar visita</a>
              <Link href={`/autos/${v.slug}`} className="btn btn-outline-light">Ver</Link>
            </div>
          </div>

          {n > 1 && (
            <div className="absolute bottom-6 right-6 hidden gap-2 md:flex">
              <button onClick={() => go(-1)} aria-label="Anterior" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black">‹</button>
              <button onClick={() => go(1)} aria-label="Siguiente" className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 hover:bg-white hover:text-black">›</button>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
