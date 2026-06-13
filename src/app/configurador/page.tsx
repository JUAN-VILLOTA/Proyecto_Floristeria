"use client";

import { useMemo, useState } from "react";
import {
  OCASIONES,
  RANGOS_PRECIO,
  type RangoPrecioId,
} from "@/config";
import { RAMOS, type Ocasion } from "@/data/ramos";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import RamoCard from "@/components/RamoCard";
import BotonWhatsApp from "@/components/BotonWhatsApp";

function TituloPaso({ numero, children }: { numero: number; children: React.ReactNode }) {
  return (
    <h2 className="flex items-center gap-3 font-display text-3xl text-tinta">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-acento text-lg text-acento">
        {numero}
      </span>
      {children}
    </h2>
  );
}

function Chip({
  activo,
  onClick,
  children,
}: {
  activo: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-4 py-2 text-sm tracking-wide transition-colors ${
        activo
          ? "border-acento bg-acento text-crema"
          : "border-marfil bg-white text-piedra hover:border-acento hover:text-acento"
      }`}
    >
      {children}
    </button>
  );
}

export default function PaginaConfigurador() {
  const [rangoId, setRangoId] = useState<RangoPrecioId | null>(null);
  const [ocasion, setOcasion] = useState<Ocasion | null>(null);
  const [estilo, setEstilo] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  const elegirRango = (id: RangoPrecioId) => {
    setRangoId(id);
    setEstilo(null);
    setColor(null);
  };

  const elegirOcasion = (id: Ocasion) => {
    setOcasion(id);
    setEstilo(null);
    setColor(null);
  };

  const rango = RANGOS_PRECIO.find((r) => r.id === rangoId);

  // Ramos que cumplen presupuesto + ocasión (sin filtros opcionales).
  const base = useMemo(() => {
    if (!rango || !ocasion) return [];
    return RAMOS.filter(
      (r) => r.precio >= rango.min && r.precio <= rango.max && r.ocasion === ocasion
    );
  }, [rango, ocasion]);

  const estilosDisponibles = [...new Set(base.map((r) => r.estilo))];
  const coloresDisponibles = [...new Set(base.flatMap((r) => r.colores))];

  const filtrados = base.filter(
    (r) =>
      (!estilo || r.estilo === estilo) && (!color || r.colores.includes(color))
  );

  // Si el filtro opcional deja muy pocas opciones, lo relajamos pero
  // mantenemos siempre presupuesto y ocasión.
  const seRelajoFiltro =
    filtrados.length < 2 && (estilo !== null || color !== null) && base.length > filtrados.length;
  const resultados = (seRelajoFiltro ? base : filtrados).slice(0, 4);

  return (
    <div className="mx-auto max-w-6xl px-5 py-16">
      <header className="text-center">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-acento">
          Configurador
        </p>
        <h1 className="mt-4 font-display text-5xl text-tinta">
          Tu ramo, a tu presupuesto
        </h1>
        <p className="mx-auto mt-4 max-w-lg leading-relaxed text-piedra">
          Tres pasos y te mostramos ramos escogidos que caben en lo que quieres
          invertir, con precio exacto y sin sorpresas.
        </p>
      </header>

      {/* Paso 1: rango de precio */}
      <section className="mt-16">
        <TituloPaso numero={1}>¿Cuánto quieres invertir?</TituloPaso>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RANGOS_PRECIO.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => elegirRango(r.id)}
              className={`rounded-2xl border p-5 text-left transition-colors ${
                rangoId === r.id
                  ? "border-acento bg-acento-claro/60"
                  : "border-marfil bg-white hover:border-acento"
              }`}
            >
              <p className="font-display text-2xl text-tinta">{r.etiqueta}</p>
              <p className="mt-1 text-sm text-piedra">{r.descripcion}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Paso 2: ocasión */}
      {rangoId && (
        <section className="mt-14">
          <TituloPaso numero={2}>¿Cuál es la ocasión?</TituloPaso>
          <div className="mt-6 flex flex-wrap gap-3">
            {OCASIONES.map((o) => (
              <Chip
                key={o.id}
                activo={ocasion === o.id}
                onClick={() => elegirOcasion(o.id)}
              >
                {o.etiqueta}
              </Chip>
            ))}
          </div>
        </section>
      )}

      {/* Paso 3: filtro opcional */}
      {rangoId && ocasion && base.length > 0 && (
        <section className="mt-14">
          <TituloPaso numero={3}>
            ¿Algún estilo o color? <span className="text-xl text-piedra">(opcional)</span>
          </TituloPaso>
          <div className="mt-6 space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-14 text-xs uppercase tracking-widest text-piedra">
                Estilo
              </span>
              <Chip activo={estilo === null} onClick={() => setEstilo(null)}>
                Cualquiera
              </Chip>
              {estilosDisponibles.map((e) => (
                <Chip key={e} activo={estilo === e} onClick={() => setEstilo(e)}>
                  {e}
                </Chip>
              ))}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="w-14 text-xs uppercase tracking-widest text-piedra">
                Color
              </span>
              <Chip activo={color === null} onClick={() => setColor(null)}>
                Cualquiera
              </Chip>
              {coloresDisponibles.map((c) => (
                <Chip key={c} activo={color === c} onClick={() => setColor(c)}>
                  {c}
                </Chip>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Resultados */}
      {rangoId && ocasion && (
        <section className="mt-16 border-t border-marfil pt-12">
          {resultados.length > 0 ? (
            <>
              <h2 className="text-center font-display text-4xl text-tinta">
                Nuestra sugerencia para ti
              </h2>
              {seRelajoFiltro && (
                <p className="mt-3 text-center text-sm text-piedra">
                  No había suficientes opciones con ese estilo o color, así que
                  te mostramos lo mejor dentro de tu presupuesto y ocasión.
                </p>
              )}
              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {resultados.map((ramo) => (
                  <RamoCard key={ramo.id} ramo={ramo} />
                ))}
              </div>
            </>
          ) : (
            <div className="mx-auto max-w-lg text-center">
              <h2 className="font-display text-4xl text-tinta">
                Aún no tenemos un ramo así… pero lo armamos
              </h2>
              <p className="mt-4 leading-relaxed text-piedra">
                Para esta combinación de presupuesto y ocasión todavía no hay
                ramos en el catálogo. Escríbenos y te proponemos algo a la
                medida, sin compromiso.
              </p>
              <div className="mt-8">
                <BotonWhatsApp
                  href={armarLinkWhatsAppGeneral(
                    `¡Hola! 🌸 Busco un ramo para ${OCASIONES.find((o) => o.id === ocasion)?.etiqueta.toLowerCase()} en el rango ${rango?.descripcion}. ¿Qué me recomiendan?`
                  )}
                >
                  Pedir una propuesta por WhatsApp
                </BotonWhatsApp>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
