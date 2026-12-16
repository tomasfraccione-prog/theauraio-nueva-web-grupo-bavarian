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
