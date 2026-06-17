import type { Metadata } from "next";
import { NOMBRE_NEGOCIO } from "@/config";
import GaleriaCliente from "@/components/GaleriaCliente";

export const metadata: Metadata = {
  title: `Galería — ${NOMBRE_NEGOCIO}`,
  description:
    "Catálogo curado de ramos y arreglos, filtrable por ocasión, estilo y color. Pedidos por WhatsApp.",
};

export default function PaginaGaleria() {
  return <GaleriaCliente />;
}
