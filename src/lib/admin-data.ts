import "server-only";
import { SAMPLE_VEHICLES } from "@/data/sample-vehicles";
import { isSupabaseConfigured } from "./supabase/config";
import { supabaseServer } from "./supabase/server";
import { VEHICLE_SELECT, rowToVehicle, type VehicleRow } from "./vehicle-rows";
import type { Vehicle } from "./types";

// Lecturas del backoffice: todo el stock, incluidos borradores y vendidos.

const demo = () => SAMPLE_VEHICLES.map((v) => ({ ...v, photoPaths: v.photos }));

export async function adminListVehicles(): Promise<Vehicle[]> {
  if (!isSupabaseConfigured) return demo();
  const supabase = await supabaseServer();
  const { data, error } = await supabase.from("vehicles").select(VEHICLE_SELECT).order("updated_at", { ascending: false });
  if (error) throw new Error(error.message);
  return (data as VehicleRow[]).map(rowToVehicle);
}

export async function adminGetVehicle(id: number): Promise<Vehicle | null> {
  if (!isSupabaseConfigured) return demo().find((v) => v.id === id) ?? null;
  const supabase = await supabaseServer();
  const { data, error } = await supabase.from("vehicles").select(VEHICLE_SELECT).eq("id", id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? rowToVehicle(data as VehicleRow) : null;
}

/** Usuario logueado y si pertenece al equipo. */
export async function adminSession() {
  if (!isSupabaseConfigured) return { demo: true as const, email: null, isStaff: true };
  const supabase = await supabaseServer();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { demo: false as const, email: null, isStaff: false };
  const { data } = await supabase.rpc("is_staff");
  return { demo: false as const, email: user.email ?? null, isStaff: data === true };
}
