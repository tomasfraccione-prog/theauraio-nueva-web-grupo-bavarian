// Supabase se conecta desde la integración de Vercel, que carga estas variables.
// Sin ellas el sitio usa el stock de ejemplo y el backoffice queda en modo demo.

export const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
export const SUPABASE_ANON_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "";

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

export const PHOTO_BUCKET = "vehiculos";

/** Las fotos del stock de ejemplo son rutas locales; las cargadas viven en Storage. */
export function photoUrl(path: string) {
  if (path.startsWith("/") || path.startsWith("http")) return path;
  return `${SUPABASE_URL}/storage/v1/object/public/${PHOTO_BUCKET}/${path}`;
}
