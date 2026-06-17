"use client";

import { useMemo, useState } from "react";
import { OCASIONES } from "@/config";
import { RAMOS } from "@/data/ramos";
import type { Ocasion } from "@/types";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import GrupoRamos from "@/components/GrupoRamos";
import BotonWhatsApp from "@/components/BotonWhatsApp";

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

export default function GaleriaCliente() {
  const [ocasion, setOcasion] = useState<Ocasion | null>(null);
  const [estilo, setEstilo] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);

  // Opciones derivadas de los datos: solo lo que existe en el catálogo.
  const ocasionesDisponibles = useMemo(
    () => OCASIONES.filter((o) => RAMOS.some((r) => r.ocasion === o.id)),
    []
  );
  const estilosDisponibles = useMemo(
    () => [...new Set(RAMOS.map((r) => r.estilo))].sort(),
    []
  );
  const coloresDisponibles = useMemo(
    () => [...new Set(RAMOS.flatMap((r) => r.colores))].sort(),
    []
  );

  const resultados = useMemo(
    () =>
      RAMOS.filter(
        (r) =>
          (!ocasion || r.ocasion === ocasion) &&
          (!estilo || r.estilo === estilo) &&
          (!color || r.colores.includes(color))
      ),
    [ocasion, estilo, color]
  );

  const hayFiltros = ocasion || estilo || color;

  return (
    <div className="mx-auto max-w-6xl px-5 py-20 md:py-24">
      {/* Encabezado editorial */}
      <header className="max-w-2xl">
        <p className="text-xs font-medium uppercase tracking-[0.32em] text-salvia">
          Galería
        </p>
        <h1 className="mt-4 font-display text-5xl leading-[1.05] tracking-tight text-tinta md:text-6xl">
          Un catálogo curado, por ocasión y estilo
        </h1>
        <p className="mt-5 max-w-lg leading-relaxed text-piedra">
          Recorre nuestros ramos y arreglos. Filtra por la ocasión, el estilo o
          el color que tienes en mente, o pídenos algo a la medida por WhatsApp.
        </p>
      </header>

      {/* Filtros */}
      <section className="mt-14 space-y-5 border-t border-marfil pt-10">
        <div className="flex flex-wrap items-center gap-3">
          <span className="w-16 text-xs uppercase tracking-widest text-piedra">
            Ocasión
          </span>
          <Chip activo={ocasion === null} onClick={() => setOcasion(null)}>
            Todas
          </Chip>
          {ocasionesDisponibles.map((o) => (
            <Chip
              key={o.id}
              activo={ocasion === o.id}
              onClick={() => setOcasion(o.id)}
            >
              {o.etiqueta}
            </Chip>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="w-16 text-xs uppercase tracking-widest text-piedra">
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
          <span className="w-16 text-xs uppercase tracking-widest text-piedra">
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
      </section>

      {/* Resultados */}
      <section className="mt-12">
        <p className="mb-8 text-sm text-piedra">
          {resultados.length}{" "}
          {resultados.length === 1 ? "ramo" : "ramos"}
          {hayFiltros ? " con estos filtros" : " en el catálogo"}
        </p>

        {resultados.length > 0 ? (
          <GrupoRamos
            key={`${ocasion ?? ""}-${estilo ?? ""}-${color ?? ""}`}
            ramos={resultados}
          />
        ) : (
          <div className="mx-auto max-w-lg py-12 text-center">
            <h2 className="font-display text-3xl tracking-tight text-tinta">
              No encontramos un ramo así… pero lo armamos
            </h2>
            <p className="mt-4 leading-relaxed text-piedra">
              Para esa combinación todavía no hay ramos en el catálogo.
              Escríbenos y te proponemos algo a la medida, sin compromiso.
            </p>
            <div className="mt-8 flex justify-center">
              <BotonWhatsApp
                href={armarLinkWhatsAppGeneral(
                  "¡Hola! 🌸 Estaba viendo la galería y busco algo en particular. ¿Me pueden ayudar?"
                )}
              >
                Pedir una propuesta por WhatsApp
              </BotonWhatsApp>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
