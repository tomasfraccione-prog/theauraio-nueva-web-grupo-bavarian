"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import type { CategorySlug } from "@/lib/types";
import VehiclePhoto from "./VehiclePhoto";
import { Icon } from "./icons";

export default function Gallery({ photos, alt, category }: { photos: string[]; alt: string; category: CategorySlug }) {
  const [i, setI] = useState(0);
  const [open, setOpen] = useState(false);
  const n = photos.length;
  const go = useCallback((d: number) => setI((x) => (x + d + n) % n), [n]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, go]);

  if (!n) return <VehiclePhoto alt={alt} category={category} label="Foto a cargar desde el backoffice" className="rounded-[16px]" />;

  return (
    <div>
      <div className="relative overflow-hidden rounded-[16px] bg-[#ECEBE7]">
        <button type="button" onClick={() => setOpen(true)} className="relative block aspect-[4/3] w-full cursor-zoom-in md:aspect-[16/10]" aria-label="Ver foto en grande">
          <Image src={photos[i]} alt={alt} fill priority sizes="(min-width: 1024px) 820px, 100vw" className="object-cover" />
        </button>
        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between">
          {n > 1 ? (
            <div className="pointer-events-auto flex gap-2">
              <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"><Icon name="left" size={18} /></button>
              <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="flex h-10 w-10 items-center justify-center rounded-full bg-white shadow"><Icon name="right" size={18} /></button>
            </div>
          ) : <span />}
          <button type="button" onClick={() => setOpen(true)} className="pointer-events-auto inline-flex h-10 items-center gap-2 rounded-full bg-white px-4 text-[14px] font-semibold shadow">
            <Icon name="expand" size={16} /> {n > 1 ? `Todas las fotos (${n})` : "Ver en grande"}
          </button>
        </div>
      </div>
      {n > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-5">
          {photos.map((p, k) => (
            <button key={p} type="button" onClick={() => setI(k)} aria-label={`Ver foto ${k + 1}`} aria-current={k === i} className={`relative aspect-[4/3] overflow-hidden rounded-[10px] ring-2 ${k === i ? "ring-black" : "ring-transparent opacity-80 hover:opacity-100"}`}>
              <Image src={p} alt="" fill sizes="160px" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      {open && (
        <div className="fixed inset-0 z-[60] flex flex-col bg-black/95 text-white" role="dialog" aria-modal="true" aria-label="Fotos">
          <div className="flex items-center justify-between px-5 py-4">
            <p className="text-[14px] text-white/70">{i + 1} / {n}</p>
            <button type="button" onClick={() => setOpen(false)} aria-label="Cerrar" className="flex h-11 w-11 items-center justify-center rounded-full hover:bg-white/10"><Icon name="close" size={22} /></button>
          </div>
          <div className="relative flex-1">
            <Image src={photos[i]} alt={alt} fill sizes="100vw" className="object-contain" />
            {n > 1 && (
              <>
                <button type="button" onClick={() => go(-1)} aria-label="Foto anterior" className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Icon name="left" size={22} /></button>
                <button type="button" onClick={() => go(1)} aria-label="Foto siguiente" className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 hover:bg-white/20"><Icon name="right" size={22} /></button>
              </>
            )}
          </div>
          <div className="h-6" />
        </div>
      )}
    </div>
  );
}
