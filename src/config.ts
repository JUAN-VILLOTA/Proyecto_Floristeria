import type { Ocasion } from "@/data/ramos";

// ⚠️ PLACEHOLDER: reemplazar por el número real de WhatsApp del negocio,
// en formato internacional sin "+" ni espacios (ej. "573001234567").
export const WHATSAPP_NUMBER = "573000000000";

// ⚠️ PLACEHOLDER: reemplazar por el nombre real del emprendimiento.
export const NOMBRE_NEGOCIO = "Flor & Alma";

export const ESLOGAN = "Dinos tu presupuesto, nosotros el ramo perfecto";

export type RangoPrecioId = "economico" | "medio" | "premium" | "lujo";

export interface RangoPrecio {
  id: RangoPrecioId;
  etiqueta: string;
  descripcion: string;
  min: number;
  max: number;
}

// Rangos de muestra (ver CLAUDE.md). Reemplazar luego por los reales.
export const RANGOS_PRECIO: RangoPrecio[] = [
  {
    id: "economico",
    etiqueta: "Económico",
    descripcion: "Hasta $40.000",
    min: 0,
    max: 40_000,
  },
  {
    id: "medio",
    etiqueta: "Medio",
    descripcion: "$40.000 – $80.000",
    min: 40_000,
    max: 80_000,
  },
  {
    id: "premium",
    etiqueta: "Premium",
    descripcion: "$80.000 – $150.000",
    min: 80_000,
    max: 150_000,
  },
  {
    id: "lujo",
    etiqueta: "Lujo / Eventos",
    descripcion: "Más de $150.000",
    min: 150_000,
    max: Number.POSITIVE_INFINITY,
  },
];

export const OCASIONES: { id: Ocasion; etiqueta: string }[] = [
  { id: "amor", etiqueta: "Amor" },
  { id: "cumpleanos", etiqueta: "Cumpleaños" },
  { id: "condolencias", etiqueta: "Condolencias" },
  { id: "agradecimiento", etiqueta: "Agradecimiento" },
  { id: "eventos", etiqueta: "Eventos" },
];
