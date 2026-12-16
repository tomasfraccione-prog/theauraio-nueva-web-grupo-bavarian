import Image from "next/image";
import type { CategorySlug } from "@/lib/types";

// Mientras no haya fotos reales del stock se muestra una silueta neutra.
// El styleguide pide fotos reales por modelo y color; no usamos imágenes generadas.

const SILHOUETTES: Record<string, string> = {
  suv: "M18 74c0-6 3-10 9-12l20-6 22-18c4-3 8-4 13-4h66c6 0 11 2 15 6l16 16 26 5c8 2 13 7 13 15v8c0 3-2 5-5 5h-13a19 19 0 0 0-38 0H82a19 19 0 0 0-38 0H23c-3 0-5-2-5-5z",
  sedan: "M14 78c0-6 4-10 10-11l30-7 26-18c5-3 10-5 16-5h52c7 0 13 3 18 7l20 16 26 4c7 1 12 6 12 13v6c0 3-2 5-5 5h-15a19 19 0 0 0-38 0H82a19 19 0 0 0-38 0H19c-3 0-5-2-5-5z",
  "pick-up": "M14 74c0-5 3-9 8-10l26-6 20-20c3-3 7-4 11-4h46c4 0 7 3 7 7v19h76c5 0 9 4 9 9v15c0 3-2 5-5 5h-15a19 19 0 0 0-38 0H82a19 19 0 0 0-38 0H19c-3 0-5-2-5-5z",
  hatchback: "M20 76c0-6 4-10 9-11l24-6 22-20c4-3 9-5 14-5h50c6 0 11 2 15 6l18 18 20 4c7 1 12 6 12 13v6c0 3-2 5-5 5h-15a19 19 0 0 0-38 0H84a19 19 0 0 0-38 0H25c-3 0-5-2-5-5z",
};

export default function VehiclePhoto({
  src,
  alt,
  category,
  label,
  className = "",
  priority = false,
}: {
  src?: string;
  alt: string;
  category: CategorySlug;
  label?: string;
  className?: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <div className={`relative aspect-[4/3] overflow-hidden bg-gray-line ${className}`}>
        <Image src={src} alt={alt} fill sizes="(min-width: 1280px) 400px, (min-width: 768px) 50vw, 100vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  const d = SILHOUETTES[category] ?? SILHOUETTES.suv;
  return (
    <div role="img" aria-label={alt} className={`relative flex aspect-[4/3] items-center justify-center bg-[#ECEBE7] ${className}`}>
      <svg viewBox="0 0 240 120" className="w-[62%] text-[#CFCDC6]" aria-hidden>
        <path d={d} fill="currentColor" />
        <circle cx="63" cy="97" r="14" fill="currentColor" />
        <circle cx="190" cy="97" r="14" fill="currentColor" />
        <circle cx="63" cy="97" r="7" fill="#ECEBE7" />
        <circle cx="190" cy="97" r="7" fill="#ECEBE7" />
      </svg>
      {label && <span className="t-label absolute bottom-3 left-4 text-[10px] text-gray-text/70">{label}</span>}
    </div>
  );
}
