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
      {/* Hero */}
      <section className="relative flex min-h-[88vh] items-end overflow-hidden">
        <Image
          src={IMAGEN_HERO}
          alt="Bouquet de flores"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Overlay degradado: transparente arriba, oscuro abajo para legibilidad */}
        <div className="absolute inset-0 bg-gradient-to-t from-tinta/80 via-tinta/20 to-transparent" />
        <Petalos />
        <div className="relative z-10 w-full px-5 pb-20 text-center md:pb-28">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-acento-claro">
            Floristería a la medida
          </p>
          <h1 className="mx-auto mt-5 max-w-3xl font-display text-5xl leading-tight text-crema md:text-7xl">
            {ESLOGAN}
          </h1>
          <p className="mx-auto mt-6 max-w-xl leading-relaxed text-crema/75">
            Sin catálogos infinitos ni precios que asustan: tú nos dices cuánto
            quieres invertir y nosotros te mostramos ramos curados que sí caben
            en tu bolsillo.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/configurador"
              className="rounded-full bg-acento px-8 py-3.5 text-sm font-medium tracking-wide text-crema transition-colors hover:bg-acento-oscuro"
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
      </section>

      {/* Cómo funciona */}
      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center font-display text-4xl text-tinta">
          Así de simple
        </h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">
          {pasos.map((paso, i) => (
            <div key={paso.titulo} className="text-center">
              <p className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-acento font-display text-xl text-acento">
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-2xl text-tinta">
                {paso.titulo}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-piedra">
                {paso.detalle}
              </p>
            </div>
          ))}
        </div>
      </Reveal>

      {/* Destacados */}
      <Reveal as="section" className="bg-marfil/50 py-20">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="text-center font-display text-4xl text-tinta">
            Algunos de nuestros ramos
          </h2>
          <p className="mx-auto mt-3 max-w-md text-center text-sm text-piedra">
            Una muestra de lo que hacemos, para todos los presupuestos.
          </p>
          <div className="mt-12">
            <GrupoRamos ramos={destacados} />
          </div>
        </div>
      </Reveal>

      {/* Banner eventos */}
      <Reveal as="section" className="mx-auto max-w-6xl px-5 py-20">
        <div className="rounded-3xl bg-tinta px-8 py-16 text-center text-crema md:px-16">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-acento-claro">
            Línea premium
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl leading-snug md:text-5xl">
            Bodas, celebraciones y eventos que merecen flores inolvidables
          </h2>
          <Link
            href="/eventos"
            className="mt-8 inline-block rounded-full border border-crema/40 px-8 py-3.5 text-sm tracking-wide transition-colors hover:border-crema hover:bg-crema hover:text-tinta"
          >
            Conocer la línea de eventos
          </Link>
        </div>
      </Reveal>
    </>
  );
}
