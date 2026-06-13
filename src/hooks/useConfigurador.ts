"use client";

import { useMemo, useState } from "react";
import { RANGOS_PRECIO, type RangoPrecioId } from "@/config";
import { RAMOS } from "@/data/ramos";
import type { Ocasion } from "@/types";

export function useConfigurador() {
  const [rangoId, setRangoId] = useState<RangoPrecioId | null>(null);
  const [ocasion, setOcasion] = useState<Ocasion | null>(null);
  const [estilo, setEstilo] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  const elegirRango = (id: RangoPrecioId) => {
    setRangoId(id);
    setEstilo(null);
    setColor(null);
  };

  const elegirOcasion = (id: Ocasion) => {
    setOcasion(id);
    setEstilo(null);
    setColor(null);
  };

  const rango = RANGOS_PRECIO.find((r) => r.id === rangoId);

  // Ramos que cumplen presupuesto + ocasión, sin filtros opcionales.
  const base = useMemo(() => {
    if (!rango || !ocasion) return [];
    return RAMOS.filter(
      (r) => r.precio >= rango.min && r.precio <= rango.max && r.ocasion === ocasion
    );
  }, [rango, ocasion]);

  const estilosDisponibles = [...new Set(base.map((r) => r.estilo))];
  const coloresDisponibles = [...new Set(base.flatMap((r) => r.colores))];

  const filtrados = base.filter(
    (r) =>
      (!estilo || r.estilo === estilo) && (!color || r.colores.includes(color))
  );

  // Si los filtros opcionales dejan menos de 2 resultados, mostramos la base
  // completa pero avisamos al usuario (se mantienen siempre presupuesto y ocasión).
  const seRelajoFiltro =
    filtrados.length < 2 &&
    (estilo !== null || color !== null) &&
    base.length > filtrados.length;

  const resultados = (seRelajoFiltro ? base : filtrados).slice(0, 4);

  return {
    rangoId,
    ocasion,
    estilo,
    color,
    rango,
    base,
    estilosDisponibles,
    coloresDisponibles,
    resultados,
    seRelajoFiltro,
    elegirRango,
    elegirOcasion,
    setEstilo,
    setColor,
  };
}
