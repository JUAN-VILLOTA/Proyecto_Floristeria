import type { Metadata } from "next";
import { NOMBRE_NEGOCIO } from "@/config";
import { RAMOS } from "@/data/ramos";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import RamoFunebre from "@/components/RamoFunebre";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Arreglos fúnebres — ${NOMBRE_NEGOCIO}`,
  description:
    "Arreglos fúnebres elaborados con respeto y dedicación. Coordinamos directamente con la familia para el diseño más adecuado.",
};

export default function PaginaFunebres() {
  const ramos = RAMOS.filter((r) => r.ocasion === "condolencias");

  return (
    <>
      {/* Encabezado */}
      <section className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-piedra">
          Arreglos fúnebres
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight tracking-tight text-tinta">
          Con respeto y dedicación
        </h1>
        <p className="mx-auto mt-5 max-w-lg leading-relaxed text-piedra">
          Acompañamos a las familias en los momentos más difíciles con arreglos
          elaborados con cuidado, honrando la memoria de quien se fue. Cada
          diseño se coordina de manera personal y discreta.
        </p>
      </section>

      {/* Arreglos */}
      <Reveal as="section" className="mx-auto max-w-4xl px-5 pb-20">
        <div className="grid gap-8 sm:grid-cols-2">
          {ramos.map((ramo) => (
            <RamoFunebre key={ramo.id} ramo={ramo} />
          ))}
        </div>

        {/* CTA final */}
        <div className="mt-16 border-t border-marfil pt-12 text-center">
          <h2 className="font-display text-3xl text-tinta">
            Coordina directamente con nosotros
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-piedra">
            Cada situación es única. Escríbenos por WhatsApp y te orientamos
            con discreción y en el menor tiempo posible.
          </p>
          <div className="mt-6">
            <BotonWhatsApp
              href={armarLinkWhatsAppGeneral(
                "Hola, quisiera coordinar un arreglo fúnebre. ¿Me pueden asesorar?"
              )}
            >
              Coordinar arreglo fúnebre
            </BotonWhatsApp>
          </div>
        </div>
      </Reveal>
    </>
  );
}
