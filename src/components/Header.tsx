"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const NAV = [
  { href: "/autos?condicion=0km", label: "0 km" },
  { href: "/autos?condicion=usado", label: "Usados" },
  { href: "/#marcas", label: "Marcas" },
  { href: "/#financiacion", label: "Financiación" },
  { href: "/#showrooms", label: "Showrooms" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-black text-white">
      <div className="wrap flex h-[72px] items-center justify-between md:h-[88px]">
        <Link href="/" aria-label="Grupo Bavarian, inicio" className="shrink-0" onClick={() => setOpen(false)}>
          <Image src="/img/logo-blanco.webp" alt="Grupo Bavarian" width={104} height={53} priority className="h-auto w-[96px] md:w-[104px]" />
        </Link>
        <nav aria-label="Principal" className="hidden items-center gap-9 lg:flex">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className="text-[15px] font-semibold text-white/85 hover:text-white">
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden lg:block">
          <Link href="/#contacto" className="btn btn-light">Contactanos</Link>
        </div>
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3.5 w-6">
            <span className={`absolute left-0 h-0.5 w-6 bg-white transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 top-1.5 h-0.5 w-6 bg-white transition ${open ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 h-0.5 w-6 bg-white transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Principal" className="border-t border-white/10 bg-black lg:hidden">
          <div className="wrap flex flex-col py-4">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="py-3 text-lg font-semibold">
                {n.label}
              </Link>
            ))}
            <Link href="/#contacto" onClick={() => setOpen(false)} className="btn btn-light mt-4">Contactanos</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
