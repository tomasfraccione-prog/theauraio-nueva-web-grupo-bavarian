"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { BRANCHES, BRANDS, CATEGORIES } from "@/lib/catalog";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import { supabaseServer } from "@/lib/supabase/server";
import type { VehicleStatus } from "@/lib/types";

export type FormState = { error?: string; fieldErrors?: Record<string, string> } | undefined;

const DEMO_MSG = "Modo demo: los cambios se van a guardar cuando conectemos Supabase.";
const STATUSES: VehicleStatus[] = ["borrador", "publicado", "reservado", "vendido"];

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

function refreshSite() {
  revalidatePath("/", "layout");
}

// --- Sesión ----------------------------------------------------------------

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) redirect("/admin");
  const email = String(fd.get("email") ?? "").trim();
  const password = String(fd.get("password") ?? "");
  if (!email || !password) return { error: "Completá el mail y la contraseña." };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "El mail o la contraseña no coinciden." };
  redirect("/admin");
}

export async function signOut() {
  if (isSupabaseConfigured) await (await supabaseServer()).auth.signOut();
  redirect(isSupabaseConfigured ? "/admin/login" : "/admin");
}

// --- Recuperar contraseña -------------------------------------------------------

export type ResetState = (FormState & { sent?: boolean }) | undefined;

export async function requestPasswordReset(_: ResetState, fd: FormData): Promise<ResetState> {
  if (!isSupabaseConfigured) return { error: DEMO_MSG };
  const email = String(fd.get("email") ?? "").trim();
  if (!email) return { error: "Escribí tu mail." };
  const h = await headers();
  const origin = `${h.get("x-forwarded-proto") ?? "https"}://${h.get("host")}`;
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${origin}/admin/auth/callback?next=/admin/nueva-clave`,
  });
  // Por seguridad, la respuesta es la misma exista o no el mail.
  if (error && error.status === 429) return { error: "Se pidieron demasiados mails seguidos. Probá de nuevo en unos minutos." };
  return { sent: true };
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  if (!isSupabaseConfigured) return { error: DEMO_MSG };
  const password = String(fd.get("password") ?? "");
  const confirm = String(fd.get("confirm") ?? "");
  if (password.length < 8) return { error: "La contraseña tiene que tener al menos 8 caracteres." };
  if (password !== confirm) return { error: "Las contraseñas no coinciden." };
  const supabase = await supabaseServer();
  const { error } = await supabase.auth.updateUser({ password });
  if (error) {
    if (error.code === "same_password") return { error: "Elegí una contraseña distinta de la anterior." };
    if (error.code === "weak_password") return { error: "La contraseña es muy débil. Sumale largo, números o símbolos." };
    return { error: "El link venció o ya se usó. Pedí uno nuevo desde «¿Olvidaste tu contraseña?»." };
  }
  redirect("/admin?clave=1");
}

// --- Vehículos ---------------------------------------------------------------

function parseVehicle(fd: FormData) {
  const s = (k: string) => String(fd.get(k) ?? "").trim();
  const n = (k: string) => (s(k) === "" ? null : Number(s(k).replace(/\./g, "").replace(",", ".")));
  const errors: Record<string, string> = {};

  const condition = s("condition") === "usado" ? "usado" : "0km";
  const brandSlug = s("brand_slug") || null;
  const brand = BRANDS.find((b) => b.slug === brandSlug);
  const make = brand ? brand.name : s("make");
  if (!make) errors.make = "Indicá la marca.";
  if (condition === "0km" && !brand) errors.brand_slug = "Un 0 km tiene que ser de una marca del grupo.";

  const model = s("model");
  if (!model) errors.model = "Indicá el modelo.";

  const year = n("year");
  if (!year || !Number.isInteger(year) || year < 1980 || year > 2100) errors.year = "Año inválido.";

  const km = condition === "0km" ? 0 : n("km");
  if (km === null || !Number.isFinite(km) || km < 0) errors.km = "Indicá los kilómetros.";

  const askPrice = fd.get("ask_price") === "on";
  const price = askPrice ? null : n("price");
  const currency = askPrice ? null : s("currency") === "ARS" ? "ARS" : "USD";
  if (!askPrice && (price === null || !Number.isFinite(price) || price <= 0)) errors.price = "Indicá el precio o marcá «Consultá precio».";

  const category = s("category");
  if (!CATEGORIES.some((c) => c.slug === category)) errors.category = "Elegí el tipo.";
  const branchId = s("branch_id");
  if (!BRANCHES.some((b) => b.id === branchId && b.kind === "ventas")) errors.branch_id = "Elegí la sucursal.";
  const status = (STATUSES.includes(s("status") as VehicleStatus) ? s("status") : "borrador") as VehicleStatus;

  let photos: string[] = [];
  try {
    photos = JSON.parse(s("photos") || "[]");
  } catch {
    photos = [];
  }

  const specs: Record<string, string | number> = {};
  for (const k of ["motor", "potencia", "traccion", "autonomia"]) if (s(`spec_${k}`)) specs[k] = s(`spec_${k}`);
  for (const k of ["puertas", "plazas"]) if (n(`spec_${k}`)) specs[k] = n(`spec_${k}`)!;

  return {
    errors,
    photos,
    row: {
      condition,
      make,
      brand_slug: brand ? brand.slug : null,
      model,
      version: s("version"),
      year: year ?? 0,
      km: km ?? 0,
      price,
      currency,
      fuel: s("fuel") || "nafta",
      transmission: s("transmission") === "manual" ? "manual" : "automatica",
      category,
      color: s("color"),
      branch_id: branchId,
      featured: fd.get("featured") === "on",
      financeable: fd.get("financeable") === "on",
      status,
      specs,
      equipment: s("equipment").split("\n").map((l) => l.trim()).filter(Boolean),
      description: s("description"),
    },
  };
}

export async function saveVehicle(_: FormState, fd: FormData): Promise<FormState> {
  const { errors, row, photos } = parseVehicle(fd);
  if (Object.keys(errors).length) return { error: "Revisá los campos marcados.", fieldErrors: errors };
  if (!isSupabaseConfigured) return { error: DEMO_MSG };

  const supabase = await supabaseServer();
  const idRaw = String(fd.get("id") ?? "");
  const base = slugify(`${row.make} ${row.model} ${row.version} ${row.condition === "0km" ? "0km" : ""} ${row.year}`);
  let id = idRaw ? Number(idRaw) : null;

  if (id) {
    const { data: prev } = await supabase.from("vehicles").select("published_at").eq("id", id).single();
    const published_at = prev?.published_at ?? (row.status === "publicado" ? new Date().toISOString() : null);
    const { error } = await supabase.from("vehicles").update({ ...row, slug: `${base}-${id}`, published_at }).eq("id", id);
    if (error) return { error: `No se pudo guardar: ${error.message}` };
  } else {
    const { data, error } = await supabase
      .from("vehicles")
      .insert({ ...row, slug: `${base}-${Date.now()}`, published_at: row.status === "publicado" ? new Date().toISOString() : null })
      .select("id")
      .single();
    if (error || !data) return { error: `No se pudo guardar: ${error?.message}` };
    id = data.id as number;
    await supabase.from("vehicles").update({ slug: `${base}-${id}` }).eq("id", id);
  }

  await supabase.from("vehicle_photos").delete().eq("vehicle_id", id);
  if (photos.length) {
    const { error } = await supabase.from("vehicle_photos").insert(photos.map((path, i) => ({ vehicle_id: id, path, sort_order: i })));
    if (error) return { error: `El vehículo se guardó, pero no las fotos: ${error.message}` };
  }

  refreshSite();
  redirect(`/admin?guardado=${id}`);
}

export async function setStatus(fd: FormData) {
  if (!isSupabaseConfigured) return;
  const id = Number(fd.get("id"));
  const status = String(fd.get("status")) as VehicleStatus;
  if (!id || !STATUSES.includes(status)) return;
  const supabase = await supabaseServer();
  const patch: Record<string, unknown> = { status };
  if (status === "publicado") {
    const { data } = await supabase.from("vehicles").select("published_at").eq("id", id).single();
    if (!data?.published_at) patch.published_at = new Date().toISOString();
  }
  await supabase.from("vehicles").update(patch).eq("id", id);
  refreshSite();
  revalidatePath("/admin");
}

export async function toggleFeatured(fd: FormData) {
  if (!isSupabaseConfigured) return;
  const id = Number(fd.get("id"));
  const supabase = await supabaseServer();
  await supabase.from("vehicles").update({ featured: fd.get("featured") === "true" }).eq("id", id);
  refreshSite();
  revalidatePath("/admin");
}

export async function deleteVehicle(fd: FormData) {
  if (!isSupabaseConfigured) return;
  const id = Number(fd.get("id"));
  const supabase = await supabaseServer();
  const { data: photos } = await supabase.from("vehicle_photos").select("path").eq("vehicle_id", id);
  const stored = (photos ?? []).map((p) => p.path as string).filter((p) => !p.startsWith("/") && !p.startsWith("http"));
  if (stored.length) await supabase.storage.from("vehiculos").remove(stored);
  await supabase.from("vehicles").delete().eq("id", id);
  refreshSite();
  redirect("/admin?eliminado=1");
}
