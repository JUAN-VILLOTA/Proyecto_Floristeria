import Link from "next/link";
import { NOMBRE_NEGOCIO } from "@/config";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-28 text-center">
      <p className="font-display text-8xl text-acento-claro">404</p>
      <p className="mt-2 text-xs font-medium uppercase tracking-[0.3em] text-acento">
        Página no encontrada
      </p>
      <h1 className="mt-6 font-display text-5xl leading-tight text-tinta">
        Esta página se perdió entre los pétalos
      </h1>
      <p className="mx-auto mt-5 max-w-md leading-relaxed text-piedra">
        La dirección que buscas no existe en {NOMBRE_NEGOCIO}. Puede que haya
        cambiado o que el enlace tenga un error.
      </p>
      <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
        <Link
          href="/configurador"
          className="rounded-pildora bg-acento px-8 py-3.5 text-sm font-medium tracking-wide text-crema transition-colors hover:bg-acento-oscuro"
        >
          Armar mi ramo
        </Link>
        <Link
          href="/"
          className="text-sm tracking-wide text-piedra underline-offset-4 transition-colors hover:text-acento hover:underline"
        >
          Volver al inicio
        </Link>
      </div>
    </div>
  );
}
