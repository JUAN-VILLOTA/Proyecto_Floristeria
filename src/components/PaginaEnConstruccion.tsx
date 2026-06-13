import Link from "next/link";

interface PaginaEnConstruccionProps {
  etiqueta: string;
  titulo: string;
  descripcion: string;
}

export default function PaginaEnConstruccion({
  etiqueta,
  titulo,
  descripcion,
}: PaginaEnConstruccionProps) {
  return (
    <div className="mx-auto max-w-3xl px-5 py-28 text-center">
      <p className="text-xs font-medium uppercase tracking-[0.3em] text-acento">
        {etiqueta}
      </p>
      <h1 className="mt-4 font-display text-5xl leading-tight text-tinta">
        {titulo}
      </h1>
      <p className="mx-auto mt-5 max-w-lg leading-relaxed text-piedra">
        {descripcion}
      </p>
      <p className="mt-3 text-sm text-piedra">
        Esta sección está en construcción. Muy pronto la verás florecer.
      </p>
      <Link
        href="/configurador"
        className="mt-10 inline-block rounded-full bg-acento px-8 py-3.5 text-sm font-medium tracking-wide text-crema transition-colors hover:bg-acento-oscuro"
      >
        Mientras tanto, arma tu ramo
      </Link>
    </div>
  );
}
