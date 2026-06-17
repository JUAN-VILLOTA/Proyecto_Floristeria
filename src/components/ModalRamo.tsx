"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import type { Ramo } from "@/data/ramos";
import { OCASIONES } from "@/config";
import { formatearPrecio } from "@/lib/formato";
import { armarLinkWhatsApp } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

interface ModalRamoProps {
  ramo: Ramo | null;
  onClose: () => void;
}

export default function ModalRamo({ ramo, onClose }: ModalRamoProps) {
  const dialogRef = useRef<HTMLDivElement>(null);

  // Bloquear scroll del body mientras el modal está abierto
  useEffect(() => {
    if (!ramo) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [ramo]);

  // Escape + foco atrapado dentro del modal
  useEffect(() => {
    if (!ramo || !dialogRef.current) return;
    const modal = dialogRef.current;
    const focusables = modal.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    first?.focus();

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { onClose(); return; }
      if (e.key !== "Tab") return;
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last?.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first?.focus(); }
      }
    };

    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [ramo, onClose]);

  if (!ramo) return null;

  const etiquetaOcasion =
    OCASIONES.find((o) => o.id === ramo.ocasion)?.etiqueta ?? ramo.ocasion;

  // Lluvia breve de pétalos al abrir, sobre la foto del ramo (decorativa).
  const petalosModal = [
    { left: "12%", size: 9, retraso: "0s", deriva: "18px", opacidad: 0.7 },
    { left: "30%", size: 7, retraso: "0.4s", deriva: "-14px", opacidad: 0.55 },
    { left: "48%", size: 11, retraso: "0.15s", deriva: "22px", opacidad: 0.7 },
    { left: "66%", size: 8, retraso: "0.55s", deriva: "-18px", opacidad: 0.6 },
    { left: "82%", size: 10, retraso: "0.3s", deriva: "16px", opacidad: 0.65 },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-tinta/60 backdrop-blur-sm"
      onClick={onClose}
      aria-label="Cerrar modal"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-titulo"
        className="relative w-full max-w-lg overflow-hidden rounded-card bg-crema shadow-card-hover animate-[fade-up_0.3s_ease-out]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
          className="absolute right-4 top-4 z-10 flex h-8 w-8 items-center justify-center rounded-pildora bg-crema/80 text-tinta backdrop-blur-sm transition-colors hover:bg-crema"
        >
          <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>

        {/* Imagen */}
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={ramo.imagen}
            alt={`Ramo ${ramo.nombre}`}
            fill
            unoptimized={ramo.imagen.endsWith(".svg")}
            sizes="(max-width: 640px) 100vw, 512px"
            className="object-cover"
          />
          {/* Lluvia breve de pétalos al abrir (decorativa) */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            {petalosModal.map((p, i) => (
              <span
                key={i}
                className="petalo-modal"
                style={
                  {
                    left: p.left,
                    width: `${p.size}px`,
                    height: `${p.size}px`,
                    "--petalo-retraso": p.retraso,
                    "--petalo-deriva": p.deriva,
                    "--petalo-opacidad": p.opacidad,
                  } as CSSProperties
                }
              />
            ))}
          </div>
          <span className="absolute bottom-3 left-3 rounded-pildora bg-crema/90 px-3 py-1 text-xs tracking-wide text-piedra">
            {etiquetaOcasion}
          </span>
        </div>

        {/* Contenido */}
        <div className="p-6">
          <h2 id="modal-titulo" className="font-display text-3xl text-tinta">
            {ramo.nombre}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-piedra">{ramo.incluye}</p>
          <div className="mt-6 flex items-center justify-between gap-4">
            <p className="font-display text-2xl text-tinta">
              {formatearPrecio(ramo.precio)}
            </p>
            <BotonWhatsApp href={armarLinkWhatsApp(ramo)}>
              Pedir por WhatsApp
            </BotonWhatsApp>
          </div>
        </div>
      </div>
    </div>
  );
}
