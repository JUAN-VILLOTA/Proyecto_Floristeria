"use client";

import { OCASIONES, RANGOS_PRECIO } from "@/config";
import { useConfigurador } from "@/hooks/useConfigurador";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import GrupoRamos from "@/components/GrupoRamos";
import BotonWhatsApp from "@/components/BotonWhatsApp";

function TituloPaso({ numero, children }: { numero: number; children: React.ReactNode }) {
  return (
    <h2 className="flex items-baseline gap-4 font-display text-3xl tracking-tight text-tinta">
      <span className="font-display text-2xl leading-none text-salvia-claro">
        {String(numero).padStart(2, "0")}
      </span>
      <span>{children}</span>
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
      className={`rounded-pildora border px-4 py-2 text-sm tracking-wide transition-colors ${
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
  const {
    rangoId,
    ocasion,
    estilo,
    color,
    rango,
    base,
    estilosDisponibles,
    coloresDisponibles,
    resultados,
    seRelajoFiltro,
    elegirRango,
    elegirOcasion,
    setEstilo,
    setColor,
  } = useConfigurador();

  return (
    <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      {/* Encabezado editorial — asesoría, no formulario */}
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
          El configurador
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-tinta md:text-6xl">
          Tu ramo, a tu presupuesto
        </h1>
        <p className="mt-5 max-w-lg leading-relaxed text-piedra">
          Tres pasos y te mostramos ramos escogidos que caben en lo que quieres
          invertir, con precio exacto y sin sorpresas.
        </p>
      </header>

      {/* Paso 1: rango de precio */}
      <section className="mt-16 border-t border-marfil pt-12">
        <TituloPaso numero={1}>¿Cuánto quieres invertir?</TituloPaso>
        {!rangoId && (
          <p className="mt-2 text-sm italic text-piedra">
            Empieza aquí — elige el rango que te acomoda.
          </p>
        )}
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {RANGOS_PRECIO.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => elegirRango(r.id)}
              className={`rounded-card border p-5 text-left transition-colors ${
                rangoId === r.id
                  ? "border-acento bg-acento-claro/50"
                  : "border-marfil bg-white hover:border-salvia-claro"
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
        <section className="mt-14 border-t border-marfil pt-12">
          <TituloPaso numero={2}>¿Cuál es la ocasión?</TituloPaso>
          <div className="mt-7 flex flex-wrap gap-3">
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
        <section className="mt-14 border-t border-marfil pt-12">
          <TituloPaso numero={3}>
            ¿Algún estilo o color?{" "}
            <span className="text-xl text-piedra">(opcional)</span>
          </TituloPaso>
          <div className="mt-7 space-y-4">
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
        <section
          key={`${rangoId}-${ocasion}`}
          className="mt-16 border-t border-marfil pt-12 animate-[fade-up_0.45s_ease-out]"
        >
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
              <div className="mt-10">
                <GrupoRamos
                  key={`${rangoId}-${ocasion}-${estilo ?? ""}-${color ?? ""}`}
                  ramos={resultados}
                />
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
