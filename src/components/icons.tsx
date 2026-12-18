import type { CategorySlug } from "@/lib/types";

export function WhatsAppIcon({ size = 18, className = "" }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3z" />
    </svg>
  );
}

// Íconos de tipo de auto: trazo redondeado, mismas curvas que los botones pill.
const PATHS: Record<CategorySlug, React.ReactNode> = {
  suv: (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5V24c0-2 1.3-3.6 3.2-4.1L10 18.5l5.4-6.2A6 6 0 0 1 20 10.2h13.6a6 6 0 0 1 4.6 2.1l5.2 6.2 4.2 1A4.5 4.5 0 0 1 51 24v3.5a3.5 3.5 0 0 1-3.5 3.5H47" />
      <path d="M19 31h15" />
      <path d="M10.5 18.5h32.5" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="40.5" cy="31" r="5" />
    </>
  ),
  "pick-up": (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5V24c0-2 1.3-3.6 3.2-4.1L10 18.5l4.6-6.1A5 5 0 0 1 18.6 10.5H26a3 3 0 0 1 3 3v6h17.5a4.5 4.5 0 0 1 4.5 4.5v3.5a3.5 3.5 0 0 1-3.5 3.5H47" />
      <path d="M19 31h15" />
      <path d="M10.5 18.5H29" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="40.5" cy="31" r="5" />
    </>
  ),
  sedan: (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5v-2.2c0-2 1.4-3.7 3.4-4.1L12 20l6.3-5.6A8 8 0 0 1 23.6 12.4h6.8a8 8 0 0 1 5.6 2.3L41.4 20l6.2 1.2A4 4 0 0 1 51 25.2v2.3a3.5 3.5 0 0 1-3.5 3.5H47" />
      <path d="M19 31h15" />
      <path d="M12 20h29.4" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="40.5" cy="31" r="5" />
    </>
  ),
  hatchback: (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5v-2.6c0-1.9 1.3-3.5 3.1-4L12 19l6.1-6A7 7 0 0 1 23 11h12a5 5 0 0 1 4.5 2.8L43 21l3.6 1A4.6 4.6 0 0 1 50 26.4v1.1a3.5 3.5 0 0 1-3.5 3.5H46" />
      <path d="M19 31h14" />
      <path d="M12 19h29" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="39.5" cy="31" r="5" />
    </>
  ),
  electrico: (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5v-2.6c0-1.9 1.3-3.5 3.1-4L12 19l6.1-6A7 7 0 0 1 23 11h12a5 5 0 0 1 4.5 2.8L43 21l3.6 1A4.6 4.6 0 0 1 50 26.4v1.1a3.5 3.5 0 0 1-3.5 3.5H46" />
      <path d="M19 31h14" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="39.5" cy="31" r="5" />
      <path d="M28 14.5l-3.5 6h4l-3 5.5" />
    </>
  ),
  utilitario: (
    <>
      <path d="M6 31h-.5A3.5 3.5 0 0 1 2 27.5V22a4 4 0 0 1 1.6-3.2L10 14l2.7-4A4 4 0 0 1 16 8.2h28a5 5 0 0 1 5 5v14.3a3.5 3.5 0 0 1-3.5 3.5H46" />
      <path d="M19 31h14" />
      <path d="M10 14h11V8.5" />
      <path d="M31 8.5V26" />
      <circle cx="12.5" cy="31" r="5" />
      <circle cx="39.5" cy="31" r="5" />
    </>
  ),
};

export function CategoryIcon({ slug, className = "" }: { slug: CategorySlug; className?: string }) {
  return (
    <svg viewBox="0 0 53 40" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {PATHS[slug]}
    </svg>
  );
}

// Íconos de interfaz: trazo de 1.6, extremos redondeados (24×24).
const UI: Record<string, React.ReactNode> = {
  gauge: <><path d="M4.5 17a8.5 8.5 0 1 1 15 0" /><path d="m12 13 3.5-4" /><circle cx="12" cy="13.5" r="1.2" /></>,
  fuel: <><path d="M4 20V6a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v14" /><path d="M3 20h12" /><path d="M6.5 9h5" /><path d="M14 10h1.5a2 2 0 0 1 2 2v4a1.5 1.5 0 0 0 3 0V8.5L18 6" /></>,
  gear: <><circle cx="6" cy="6" r="1.8" /><circle cx="12" cy="6" r="1.8" /><circle cx="18" cy="6" r="1.8" /><circle cx="6" cy="18" r="1.8" /><circle cx="12" cy="18" r="1.8" /><path d="M6 8v8M12 8v8M18 8v4H6" /></>,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="3" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  bookmark: <path d="M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z" />,
  share: <><path d="M12 15V4" /><path d="m8 8 4-4 4 4" /><path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" /></>,
  arrow: <><path d="M7 17 17 7" /><path d="M8 7h9v9" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></>,
  left: <path d="m15 5-7 7 7 7" />,
  right: <path d="m9 5 7 7-7 7" />,
  grid: <><rect x="4" y="4" width="7" height="7" rx="1.5" /><rect x="13" y="4" width="7" height="7" rx="1.5" /><rect x="4" y="13" width="7" height="7" rx="1.5" /><rect x="13" y="13" width="7" height="7" rx="1.5" /></>,
  list: <><rect x="4" y="5" width="16" height="6" rx="1.5" /><rect x="4" y="13" width="16" height="6" rx="1.5" /></>,
  car: <><path d="M5 16H4a1 1 0 0 1-1-1v-3l2-5a2 2 0 0 1 1.9-1.3h10.2A2 2 0 0 1 19 7l2 5v3a1 1 0 0 1-1 1h-1" /><path d="M3.5 11.5h17" /><circle cx="7.5" cy="16.5" r="2" /><circle cx="16.5" cy="16.5" r="2" /><path d="M9.5 16.5h5" /></>,
  door: <><path d="M5 20V9l6-5h8v16z" /><path d="M5 11h14M15 14h2" /></>,
  palette: <><path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.7-.8 1.7-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H16a5 5 0 0 0 5-5c0-4-4-7.2-9-7.2z" /><circle cx="7.5" cy="11" r="1" /><circle cx="10" cy="7.5" r="1" /><circle cx="14.5" cy="7.5" r="1" /></>,
  engine: <><path d="M4 10v6M4 13h2M6 9h3V7h5v2h2l2 2h2v5h-2l-2 2H9l-3-3V9z" /></>,
  seat: <><circle cx="9" cy="7" r="3" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0" /><path d="M16 4.5a3 3 0 0 1 0 5.5M17.5 14.5a5.5 5.5 0 0 1 3 5.5" /></>,
  tag: <><path d="M3.5 12.5V5a1.5 1.5 0 0 1 1.5-1.5h7.5l8 8a1.5 1.5 0 0 1 0 2.1l-6.4 6.4a1.5 1.5 0 0 1-2.1 0z" /><circle cx="8" cy="8" r="1.4" /></>,
  wheel: <><circle cx="12" cy="12" r="8.5" /><circle cx="12" cy="12" r="2.5" /><path d="M12 3.5v6M5 15l5-1.5M19 15l-5-1.5" /></>,
  shield: <><path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z" /><path d="m9 12 2 2 4-4" /></>,
  wrench: <path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5a4 4 0 0 1-2-2zM14.5 6.5 17 4l3 3-2.5 2.5" />,
  coins: <><ellipse cx="9" cy="7" rx="5.5" ry="2.5" /><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7" /><path d="M9.5 16.5c.9.3 2 .5 3 .5 3 0 5.5-1.1 5.5-2.5v-4" /><path d="M3.5 11v4c0 1.4 2.5 2.5 5.5 2.5" /></>,
  swap: <><path d="M7 7h12l-3-3M17 17H5l3 3" /></>,
  phone: <path d="M6.6 3.5h2.6l1.3 4-2 1.3a11 11 0 0 0 6.7 6.7l1.3-2 4 1.3v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2z" />,
  play: <path d="M8 5.5v13l10-6.5z" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  expand: <><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" /></>,
  star: <path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z" />,
};

export type IconName = keyof typeof UI;

export function Icon({ name, size = 20, className = "", strokeWidth = 1.6, fill = "none" }: { name: IconName; size?: number; className?: string; strokeWidth?: number; fill?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden className={className}>
      {UI[name]}
    </svg>
  );
}
