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
        {ramos.map((ramo) => (
          <RamoCard
            key={ramo.id}
            ramo={ramo}
            onVerDetalle={() => setRamoSeleccionado(ramo)}
          />
        ))}
      </div>
      <ModalRamo
        ramo={ramoSeleccionado}
        onClose={() => setRamoSeleccionado(null)}
      />
    </>
  );
}
