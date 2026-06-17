import Image from "next/image";
import type { Ramo } from "@/data/ramos";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

export default function RamoFunebre({ ramo }: { ramo: Ramo }) {
  const href = armarLinkWhatsAppGeneral(
    `Hola, me interesa el arreglo fúnebre "${ramo.nombre}". ¿Me pueden asesorar?`
  );

  return (
    <article className="flex flex-col overflow-hidden rounded-card border border-piedra/15 bg-white shadow-card">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={ramo.imagen}
          alt={ramo.nombre}
          fill
          unoptimized={ramo.imagen.endsWith(".svg")}
          sizes="(max-width: 640px) 100vw, 50vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <h3 className="font-display text-2xl text-tinta">{ramo.nombre}</h3>
        <p className="flex-1 text-sm leading-relaxed text-piedra">{ramo.incluye}</p>
        <div className="mt-2">
          <BotonWhatsApp href={href} variante="contorno">
            Consultar disponibilidad
          </BotonWhatsApp>
        </div>
      </div>
    </article>
  );
}
