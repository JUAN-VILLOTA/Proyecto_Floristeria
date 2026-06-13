"use client";

import { useState } from "react";
import type { Ramo } from "@/data/ramos";
import RamoCard from "@/components/RamoCard";
import ModalRamo from "@/components/ModalRamo";

interface GrupoRamosProps {
  ramos: Ramo[];
}

export default function GrupoRamos({ ramos }: GrupoRamosProps) {
  const [ramoSeleccionado, setRamoSeleccionado] = useState<Ramo | null>(null);

  return (
    <>
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {ramos.map((ramo, i) => (
          // Entrada escalonada: cada ramo "llega a su lugar" con un leve retraso.
          // animation-fill: both mantiene la card oculta hasta su turno.
          <div
            key={ramo.id}
            className="animate-[fade-up_0.5s_ease-out_both]"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <RamoCard
              ramo={ramo}
              onVerDetalle={() => setRamoSeleccionado(ramo)}
            />
          </div>
        ))}
      </div>
      <ModalRamo
        ramo={ramoSeleccionado}
        onClose={() => setRamoSeleccionado(null)}
      />
    </>
  );
}
