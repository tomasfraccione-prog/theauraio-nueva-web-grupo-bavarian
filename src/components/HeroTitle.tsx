"use client";

import { useEffect, useState } from "react";

// "Tu próximo auto está en Grupo Bavarian" y, tras una pausa, "Grupo Bavarian"
// sube y deja lugar a "Puerto Madero". Con movimiento reducido el cambio es directo.

export default function HeroTitle() {
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setSwapped(true), 2200);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <h1 className="t-display mt-4 max-w-[680px]" aria-label="Tu próximo auto está en Grupo Bavarian, en Puerto Madero.">
      <span aria-hidden className="block">Tu próximo auto</span>
      <span aria-hidden className="block">está en</span>
      <span aria-hidden className="relative block h-[1.1em] overflow-hidden">
        <span
          className={`absolute inset-x-0 top-0 block whitespace-nowrap transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            swapped ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          Grupo Bavarian
        </span>
        <span
          className={`absolute inset-x-0 top-0 block whitespace-nowrap transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
            swapped ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
          Puerto Madero.
        </span>
      </span>
    </h1>
  );
}
