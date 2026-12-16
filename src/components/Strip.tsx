"use client";

import Link from "next/link";
import { useRef } from "react";

// Franja horizontal de autos con desplazamiento nativo y flechas.
export default function Strip({
  title,
  subtitle,
  href,
  hrefLabel,
  children,
  tone = "off-white",
}: {
  title: string;
  subtitle?: string;
  href: string;
  hrefLabel: string;
  children: React.ReactNode;
  tone?: "off-white" | "white";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.9, behavior: "smooth" });
  };

  return (
    <section className={tone === "white" ? "bg-white" : "bg-off-white"}>
      <div className="wrap py-12 md:py-16">
        <div className="flex items-end justify-between gap-6">
          <div>
            <h2 className="t-h2">{title}</h2>
            {subtitle && <p className="mt-2 text-gray-text">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <Link href={href} className="hidden text-[15px] font-semibold underline underline-offset-4 md:inline">{hrefLabel}</Link>
            <button onClick={() => move(-1)} aria-label="Ver anteriores" className="hidden h-11 w-11 items-center justify-center rounded-full border border-black/20 text-lg hover:bg-black hover:text-white md:flex">‹</button>
            <button onClick={() => move(1)} aria-label="Ver siguientes" className="hidden h-11 w-11 items-center justify-center rounded-full border border-black/20 text-lg hover:bg-black hover:text-white md:flex">›</button>
          </div>
        </div>
        <div
          ref={ref}
          className="-mx-5 mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-2 md:mx-0 md:scroll-px-0 md:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {children}
        </div>
        <Link href={href} className="btn btn-outline mt-6 w-full md:hidden">{hrefLabel}</Link>
      </div>
    </section>
  );
}
