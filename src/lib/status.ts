import type { VehicleStatus } from "./types";

export const STATUS_LABEL: Record<VehicleStatus, string> = {
  publicado: "Publicado",
  reservado: "Reservado",
  borrador: "Borrador",
  vendido: "Vendido",
};
