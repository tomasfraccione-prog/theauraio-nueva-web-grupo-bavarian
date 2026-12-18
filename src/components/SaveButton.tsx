"use client";

import { useEffect, useState } from "react";
import { Icon } from "./icons";

// Guardados: viven en el navegador de cada visitante (no requieren cuenta).
const KEY = "bavarian:guardados";
const read = (): number[] => {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
};

export default function SaveButton({ id, label, withText = false, className = "" }: { id: number; label: string; withText?: boolean; className?: string }) {
  const [saved, setSaved] = useState(false);
  useEffect(() => {
    setSaved(read().includes(id));
    const sync = () => setSaved(read().includes(id));
    window.addEventListener("bavarian:guardados", sync);
    return () => window.removeEventListener("bavarian:guardados", sync);
  }, [id]);

  const toggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const list = read();
    const next = list.includes(id) ? list.filter((x) => x !== id) : [...list, id];
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {}
    setSaved(next.includes(id));
    window.dispatchEvent(new Event("bavarian:guardados"));
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={saved}
      aria-label={saved ? `Quitar ${label} de guardados` : `Guardar ${label}`}
      className={`relative z-10 inline-flex items-center gap-2 text-[14px] font-semibold ${className}`}
    >
      {withText && <span>{saved ? "Guardado" : "Guardar"}</span>}
      <span className={`flex h-9 w-9 items-center justify-center rounded-full transition ${saved ? "bg-black text-white" : "bg-white text-black shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:bg-black hover:text-white"}`}>
        <Icon name="bookmark" size={16} fill={saved ? "currentColor" : "none"} />
      </span>
    </button>
  );
}
