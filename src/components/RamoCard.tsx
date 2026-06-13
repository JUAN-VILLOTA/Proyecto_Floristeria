import type { Ramo } from "@/data/ramos";
import { OCASIONES } from "@/config";
import { formatearPrecio } from "@/lib/formato";
import { armarLinkWhatsApp } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

export default function RamoCard({ ramo }: { ramo: Ramo }) {
  const etiquetaOcasion =
    OCASIONES.find((o) => o.id === ramo.ocasion)?.etiqueta ?? ramo.ocasion;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        {/* Placeholders SVG locales; con fotos reales se podrá migrar a next/image */}
        <img
          src={ramo.imagen}
          alt={`Ramo ${ramo.nombre}`}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-crema/90 px-3 py-1 text-xs tracking-wide text-piedra">
          {etiquetaOcasion}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-2xl text-tinta">{ramo.nombre}</h3>
        <p className="flex-1 text-sm leading-relaxed text-piedra">{ramo.incluye}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-lg font-medium text-tinta">
            {formatearPrecio(ramo.precio)}
          </p>
          <BotonWhatsApp href={armarLinkWhatsApp(ramo)} variante="contorno">
            Pedir
          </BotonWhatsApp>
        </div>
      </div>
    </article>
  );
}
