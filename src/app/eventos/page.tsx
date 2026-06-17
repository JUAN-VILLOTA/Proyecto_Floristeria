import Image from "next/image";
import type { Metadata } from "next";
import { NOMBRE_NEGOCIO } from "@/config";
import { RAMOS } from "@/data/ramos";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Eventos — ${NOMBRE_NEGOCIO}`,
  description:
    "Arreglos florales de gran formato para bodas, aniversarios y celebraciones, diseñados a la medida de cada espacio. Coordinación por WhatsApp.",
};

const servicios = [
  {
    titulo: "Bodas",
    detalle: "Centros de mesa, arcos, caminos de flores y el ramo de novia, en una misma paleta.",
  },
  {
    titulo: "Aniversarios y celebraciones",
    detalle: "Ambientaciones íntimas o de gran escala, pensadas para el momento exacto.",
  },
  {
    titulo: "Corporativo",
    detalle: "Recepciones, lanzamientos y espacios de marca con un acabado impecable.",
  },
];

export default function PaginaEventos() {
  const arreglos = RAMOS.filter((r) => r.ocasion === "eventos");

  return (
    <div className="bg-noche text-noche-texto">
      {/* Hero oscuro premium */}
      <section className="mx-auto max-w-6xl px-5 py-24 md:py-32">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.32em] text-oro">
            Línea premium
          </p>
          <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight md:text-7xl">
            Flores que convierten un evento en un recuerdo
          </h1>
          <p className="mt-6 max-w-lg leading-relaxed text-noche-tenue">
            Arreglos de gran formato diseñados a la medida de cada espacio. Nos
            sentamos contigo, entendemos el lugar y la ocasión, y proponemos una
            ambientación floral que esté a la altura del día.
          </p>
          <div className="mt-9">
            <BotonWhatsApp
              href={armarLinkWhatsAppGeneral(
                "Hola, me gustaría cotizar flores para un evento. ¿Me pueden asesorar?"
              )}
            >
              Cotizar mi evento
            </BotonWhatsApp>
          </div>
        </div>
      </section>

      {/* Qué hacemos — lista editorial, no tarjetas-ícono */}
      <Reveal as="section" className="border-t border-white/10 bg-noche-superficie">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.85fr_1.15fr] md:gap-20 md:py-24">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-oro">
              Lo que diseñamos
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight md:text-5xl">
              Cada espacio, su propia atmósfera
            </h2>
          </div>
          <ol>
            {servicios.map((s) => (
              <li
                key={s.titulo}
                className="border-t border-white/10 py-6 first:border-t-0 first:pt-0"
              >
                <h3 className="font-display text-2xl">{s.titulo}</h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-noche-tenue">
                  {s.detalle}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* Muestra de arreglos */}
      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20 md:py-24">
        <h2 className="font-display text-4xl tracking-tight md:text-5xl">
          Algunos de nuestros arreglos
        </h2>
        <p className="mt-3 max-w-md text-sm text-noche-tenue">
          Una muestra del trabajo de gran formato. Cada evento se cotiza según
          el espacio, la temporada y las flores elegidas.
        </p>

        <div className="mt-12 grid gap-8 sm:grid-cols-2">
          {arreglos.map((arreglo) => (
            <article
              key={arreglo.id}
              className="overflow-hidden rounded-card border border-white/10 bg-white/[0.03]"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={arreglo.imagen}
                  alt={arreglo.nombre}
                  fill
                  unoptimized={arreglo.imagen.endsWith(".svg")}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="font-display text-2xl">{arreglo.nombre}</h3>
                <p className="mt-2 text-sm leading-relaxed text-noche-tenue">
                  {arreglo.incluye}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* Nota honesta: fotografía real pendiente para esta sección */}
        <p className="mt-6 text-xs italic text-noche-tenue/70">
          Imágenes de referencia. La fotografía real de eventos se incorporará
          próximamente.
        </p>
      </Reveal>

      {/* CTA final */}
      <Reveal as="section" className="border-t border-white/10 bg-noche-superficie">
        <div className="mx-auto max-w-2xl px-5 py-20 text-center md:py-24">
          <h2 className="font-display text-3xl tracking-tight md:text-4xl">
            Cuéntanos qué estás celebrando
          </h2>
          <p className="mx-auto mt-4 max-w-md leading-relaxed text-noche-tenue">
            Escríbenos por WhatsApp con la fecha, el lugar y la idea que tienes.
            Te respondemos con una propuesta a la medida.
          </p>
          <div className="mt-8 flex justify-center">
            <BotonWhatsApp
              href={armarLinkWhatsAppGeneral(
                "Hola, quisiera cotizar flores para un evento. Les cuento los detalles:"
              )}
            >
              Cotizar mi evento
            </BotonWhatsApp>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
