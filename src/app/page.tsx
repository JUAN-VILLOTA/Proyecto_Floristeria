import Image from "next/image";
import Link from "next/link";
import { ESLOGAN } from "@/config";
import { RAMOS } from "@/data/ramos";
import GrupoRamos from "@/components/GrupoRamos";
import Reveal from "@/components/Reveal";
import Petalos from "@/components/Petalos";

// Reemplazar esta ruta cuando haya una foto de hero dedicada
const IMAGEN_HERO = "/ramos/Ramo_Girasoles.jpg";

const pasos = [
  {
    titulo: "Dinos tu presupuesto",
    detalle: "Elige el rango que te acomoda, desde un detalle sencillo hasta un arreglo de lujo.",
  },
  {
    titulo: "Cuéntanos la ocasión",
    detalle: "Amor, cumpleaños, condolencias, agradecimiento o un evento especial.",
  },
  {
    titulo: "Elige entre lo mejor",
    detalle: "Te sugerimos pocos ramos, bien escogidos, con precio exacto. Pides por WhatsApp y listo.",
  },
];

const destacadosIds = ["luz-de-verano", "dulce-tentacion", "circulo-eterno"];

export default function PaginaInicio() {
  const destacados = RAMOS.filter((r) => destacadosIds.includes(r.id));

  return (
    <>
      {/* Hero — composición editorial, contenido anclado abajo-izquierda */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden">
        <Image
          src={IMAGEN_HERO}
          alt="Bouquet de flores"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay diagonal: más denso en la esquina del texto para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-tr from-tinta/85 via-tinta/40 to-transparent" />
        <Petalos />
        <div className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-20 md:pb-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-acento-claro">
              Floristería a la medida
            </p>
            <h1 className="mt-5 font-display text-5xl leading-[1.05] tracking-tight text-crema md:text-7xl">
              {ESLOGAN}
            </h1>
            <p className="mt-6 max-w-lg leading-relaxed text-crema/75">
              Sin catálogos infinitos ni precios que asustan: tú nos dices cuánto
              quieres invertir y nosotros te mostramos ramos curados que sí caben
              en tu bolsillo.
            </p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link
                href="/configurador"
                className="rounded-pildora bg-acento px-8 py-3.5 text-sm font-medium tracking-wide text-crema transition-colors hover:bg-acento-oscuro"
              >
                Armar mi ramo según mi presupuesto
              </Link>
              <Link
                href="/galeria"
                className="text-sm tracking-wide text-crema/75 underline-offset-4 transition-colors hover:text-crema hover:underline"
              >
                Ver la galería
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Cómo funciona — secuencia editorial asimétrica, sin tarjetas-ícono */}
      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div className="grid gap-12 md:grid-cols-[0.85fr_1.15fr] md:gap-20">
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
              Cómo funciona
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight tracking-tight text-tinta md:text-5xl">
              Así de simple
            </h2>
            <p className="mt-5 max-w-sm leading-relaxed text-piedra">
              Tres pasos, sin abrumarte con opciones. La idea es guiarte hasta el
              ramo correcto, no perderte en un catálogo.
            </p>
          </div>
          <ol>
            {pasos.map((paso, i) => (
              <li
                key={paso.titulo}
                className="flex gap-6 border-t border-marfil py-6 first:border-t-0 first:pt-0"
              >
                <span className="font-display text-4xl leading-none text-salvia-claro">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl text-tinta">
                    {paso.titulo}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-piedra">
                    {paso.detalle}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Reveal>

      {/* Destacados */}
      <Reveal as="section" className="bg-salvia-suave/40 py-24 md:py-28">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
                Una muestra
              </p>
              <h2 className="mt-4 font-display text-4xl tracking-tight text-tinta md:text-5xl">
                Algunos de nuestros ramos
              </h2>
            </div>
            <Link
              href="/galeria"
              className="hidden text-sm tracking-wide text-acento underline-offset-4 transition-colors hover:underline md:inline-block"
            >
              Ver toda la galería →
            </Link>
          </div>
          <div className="mt-12">
            <GrupoRamos ramos={destacados} />
          </div>
          <Link
            href="/galeria"
            className="mt-8 inline-block text-sm tracking-wide text-acento underline-offset-4 transition-colors hover:underline md:hidden"
          >
            Ver toda la galería →
          </Link>
        </div>
      </Reveal>

      {/* Banner eventos — anticipo del lenguaje oscuro premium */}
      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-24 md:py-28">
        <div className="relative overflow-hidden rounded-card bg-noche px-8 py-16 text-noche-texto md:px-16 md:py-20">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.32em] text-oro">
              Línea premium
            </p>
            <h2 className="mt-4 font-display text-4xl leading-snug tracking-tight md:text-5xl">
              Bodas, celebraciones y eventos que merecen flores inolvidables
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-noche-tenue">
              Arreglos de gran formato diseñados a la medida de cada espacio,
              con la atención que un día importante merece.
            </p>
            <Link
              href="/eventos"
              className="mt-9 inline-block rounded-pildora border border-oro/50 px-8 py-3.5 text-sm tracking-wide text-oro transition-colors hover:bg-oro hover:text-noche"
            >
              Conocer la línea de eventos
            </Link>
          </div>
        </div>
      </Reveal>
    </>
  );
}
