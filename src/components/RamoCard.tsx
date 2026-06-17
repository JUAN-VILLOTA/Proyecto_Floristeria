"use client";

import { useState } from "react";
import Image from "next/image";
import type { Ramo } from "@/data/ramos";
import { OCASIONES } from "@/config";
import { formatearPrecio } from "@/lib/formato";
import { armarLinkWhatsApp } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

interface RamoCardProps {
  ramo: Ramo;
  onVerDetalle?: () => void;
}

export default function RamoCard({ ramo, onVerDetalle }: RamoCardProps) {
  const [imgError, setImgError] = useState(false);

  const etiquetaOcasion =
    OCASIONES.find((o) => o.id === ramo.ocasion)?.etiqueta ?? ramo.ocasion;

  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-card bg-white shadow-card transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1.5 hover:shadow-card-hover ${
        onVerDetalle
          ? "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-acento"
          : ""
      }`}
      onClick={onVerDetalle}
      role={onVerDetalle ? "button" : undefined}
      tabIndex={onVerDetalle ? 0 : undefined}
      onKeyDown={
        onVerDetalle
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onVerDetalle();
              }
            }
          : undefined
      }
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        {imgError ? (
          <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-acento-claro">
            <svg viewBox="0 0 24 24" fill="none" className="h-10 w-10 text-acento" aria-hidden="true">
              <path d="M12 3C9.8 3 8.5 4.8 8.5 6.5c0 1.2.6 2.3 1.5 3C8.2 10.3 7 12 7 14h10c0-2-1.2-3.7-3-4.5.9-.7 1.5-1.8 1.5-3C15.5 4.8 14.2 3 12 3Z" fill="currentColor" opacity=".4" />
              <path d="M12 10v11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="font-display text-sm text-acento">{ramo.nombre}</span>
          </div>
        ) : (
          <Image
            src={ramo.imagen}
            alt={`Ramo ${ramo.nombre}`}
            fill
            unoptimized={ramo.imagen.endsWith(".svg")}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
            onError={() => setImgError(true)}
          />
        )}
        {/* Velo cálido que aflora al pasar el cursor, da profundidad sin tapar */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-tinta/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
        <span className="absolute left-3 top-3 rounded-pildora bg-crema/90 px-3 py-1 text-xs tracking-wide text-piedra transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
          {etiquetaOcasion}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-5">
        <h3 className="font-display text-2xl text-tinta transition-colors duration-300 group-hover:text-acento">
          {ramo.nombre}
        </h3>
        <p className="flex-1 text-sm leading-relaxed text-piedra">{ramo.incluye}</p>
        <div className="mt-2 flex items-center justify-between gap-3">
          <p className="text-lg font-medium text-tinta">
            {formatearPrecio(ramo.precio)}
          </p>
          {/* stopPropagation evita que el clic en WhatsApp abra el modal */}
          <div onClick={(e) => e.stopPropagation()}>
            <BotonWhatsApp href={armarLinkWhatsApp(ramo)} variante="contorno">
              Pedir
            </BotonWhatsApp>
          </div>
        </div>
      </div>
    </article>
  );
}
