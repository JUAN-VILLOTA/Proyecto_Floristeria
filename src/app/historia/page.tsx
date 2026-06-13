import Image from "next/image";
import type { Metadata } from "next";
import { NOMBRE_NEGOCIO } from "@/config";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Nuestra historia — ${NOMBRE_NEGOCIO}`,
};

const flores = [
  {
    nombre: "Girasol",
    imagen: "/ramos/Ramo_Girasoles.jpg",
    significado:
      "Símbolo de lealtad, admiración y alegría pura. El girasol sigue la luz del sol a lo largo del día, tal como quienes lo regalan expresan su devoción hacia la persona especial. Un bouquet de girasoles dice: «eres mi luz».",
  },
  {
    nombre: "Rosa Roja",
    imagen: "/ramos/Ramo6.jpg",
    significado:
      "La declaración más universal del amor romántico. Regalar rosas rojas es reconocer una pasión profunda y una devoción sincera. En la historia de la humanidad, pocas flores han dicho tanto con tan solo un pétalo.",
  },
  {
    nombre: "Rosa Rosada",
    imagen: "/ramos/Ramo2.jpg",
    significado:
      "Gratitud, admiración y ternura en estado puro. La rosa rosada no grita, susurra. Es el regalo ideal para celebrar a alguien que ilumina tu vida sin necesidad de una ocasión especial.",
  },
  {
    nombre: "Lirio Blanco",
    imagen: "/ramos/lirios-blancos.svg",
    significado:
      "Pureza, paz y renovación. Los lirios blancos acompañan tanto las celebraciones más felices como los momentos de duelo, pues simbolizan el paso a un nuevo estado. Su fragancia suave invita a la serenidad.",
  },
  {
    nombre: "Peonía",
    imagen: "/ramos/peonias-premium.svg",
    significado:
      "Prosperidad, buena fortuna y amor floreciente. En la cultura oriental es la flor de los augurios positivos. En occidente, su cuerpo abundante de pétalos la convierte en símbolo de romance maduro y generoso.",
  },
  {
    nombre: "Tulipán",
    imagen: "/ramos/tulipanes-mini.svg",
    significado:
      "Amor perfecto y declaración sincera. Cada color matiza el mensaje: los rojos declaran amor apasionado, los amarillos expresan alegría, los blancos piden disculpas. Regalar tulipanes es hablar con precisión desde el corazón.",
  },
];

export default function PaginaHistoria() {
  return (
    <>
      {/* Encabezado */}
      <section className="mx-auto max-w-2xl px-5 py-20 text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-acento">
          Nuestra historia
        </p>
        <h1 className="mt-4 font-display text-5xl leading-tight text-tinta">
          Un emprendimiento que floreció de a poco
        </h1>
        <p className="mx-auto mt-6 max-w-xl leading-relaxed text-piedra">
          Nacimos de la convicción de que cada flor tiene algo que decir y de
          que mereces flores que se ajusten a lo que puedes y quieres dar, sin
          importar el presupuesto. Cada ramo que hacemos lleva detrás horas de
          cuidado, selección y amor por el oficio.
        </p>
      </section>

      {/* El lenguaje de las flores */}
      <Reveal as="section" className="bg-marfil/40 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-display text-4xl text-tinta">
            El lenguaje de las flores
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-center text-sm leading-relaxed text-piedra">
            Cada flor carga un significado que se ha transmitido por siglos.
            Elegir la correcta convierte un detalle en un mensaje.
          </p>

          <div className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {flores.map((flor) => (
              <article
                key={flor.nombre}
                className="overflow-hidden rounded-2xl bg-white shadow-sm"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={flor.imagen}
                    alt={flor.nombre}
                    fill
                    unoptimized={flor.imagen.endsWith(".svg")}
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-2xl text-tinta">
                    {flor.nombre}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-piedra">
                    {flor.significado}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </Reveal>
    </>
  );
}
