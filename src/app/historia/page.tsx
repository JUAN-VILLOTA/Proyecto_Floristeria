import type { Metadata } from "next";
import { NOMBRE_NEGOCIO } from "@/config";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: `Nuestra historia — ${NOMBRE_NEGOCIO}`,
};

const flores = [
  {
    nombre: "Girasol",
    significado:
      "Símbolo de lealtad, admiración y alegría pura. El girasol sigue la luz del sol a lo largo del día, tal como quienes lo regalan expresan su devoción hacia la persona especial. Un bouquet de girasoles dice: «eres mi luz».",
  },
  {
    nombre: "Rosa Roja",
    significado:
      "La declaración más universal del amor romántico. Regalar rosas rojas es reconocer una pasión profunda y una devoción sincera. En la historia de la humanidad, pocas flores han dicho tanto con tan solo un pétalo.",
  },
  {
    nombre: "Rosa Rosada",
    significado:
      "Gratitud, admiración y ternura en estado puro. La rosa rosada no grita, susurra. Es el regalo ideal para celebrar a alguien que ilumina tu vida sin necesidad de una ocasión especial.",
  },
  {
    nombre: "Lirio Blanco",
    significado:
      "Pureza, paz y renovación. Los lirios blancos acompañan tanto las celebraciones más felices como los momentos de duelo, pues simbolizan el paso a un nuevo estado. Su fragancia suave invita a la serenidad.",
  },
  {
    nombre: "Peonía",
    significado:
      "Prosperidad, buena fortuna y amor floreciente. En la cultura oriental es la flor de los augurios positivos. En occidente, su cuerpo abundante de pétalos la convierte en símbolo de romance maduro y generoso.",
  },
  {
    nombre: "Tulipán",
    significado:
      "Amor perfecto y declaración sincera. Cada color matiza el mensaje: los rojos declaran amor apasionado, los amarillos expresan alegría, los blancos piden disculpas. Regalar tulipanes es hablar con precisión desde el corazón.",
  },
];

export default function PaginaHistoria() {
  return (
    <>
      {/* Encabezado editorial */}
      <section className="mx-auto max-w-3xl px-5 py-24 md:py-28">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
          Nuestra historia
        </p>
        <h1 className="mt-4 max-w-2xl font-display text-5xl leading-[1.05] tracking-tight text-tinta md:text-6xl">
          Un emprendimiento que floreció de a poco
        </h1>
        <p className="mt-6 max-w-xl leading-relaxed text-piedra">
          Nacimos de la convicción de que cada flor tiene algo que decir y de
          que mereces flores que se ajusten a lo que puedes y quieres dar, sin
          importar el presupuesto. Cada ramo que hacemos lleva detrás horas de
          cuidado, selección y amor por el oficio.
        </p>
        {/* Marcador honesto: relato del emprendimiento pendiente de redacción */}
        <p className="mt-4 max-w-xl text-sm italic text-piedra/70">
          (Aquí irá el relato real del emprendimiento: cómo empezó, quién está
          detrás y qué lo hace distinto.)
        </p>
      </section>

      {/* El lenguaje de las flores — glosario tipográfico, sin mezcla de imágenes */}
      <Reveal as="section" className="bg-salvia-suave/40 py-24 md:py-28">
        <div className="mx-auto max-w-4xl px-5">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
              El lenguaje de las flores
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-tinta md:text-5xl">
              Cada flor carga un mensaje
            </h2>
            <p className="mt-5 leading-relaxed text-piedra">
              Un significado transmitido por siglos. Elegir la correcta
              convierte un detalle en una declaración.
            </p>
          </div>

          <dl className="mt-14 border-t border-marfil">
            {flores.map((flor) => (
              <div
                key={flor.nombre}
                className="grid gap-2 border-b border-marfil py-7 md:grid-cols-[0.32fr_0.68fr] md:gap-10"
              >
                <dt className="font-display text-2xl tracking-tight text-tinta">
                  {flor.nombre}
                </dt>
                <dd className="text-sm leading-relaxed text-piedra">
                  {flor.significado}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </Reveal>
    </>
  );
}
