"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NOMBRE_NEGOCIO } from "@/config";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

const enlaces = [
  { href: "/configurador", etiqueta: "Configurador" },
  { href: "/galeria", etiqueta: "Galería" },
  { href: "/eventos", etiqueta: "Eventos" },
  { href: "/funebres", etiqueta: "Fúnebres" },
  { href: "/historia", etiqueta: "Historia" },
];

export default function Navbar() {
  const [abierto, setAbierto] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-marfil bg-crema/95 backdrop-blur-sm">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
        {/* Wordmark con marca tipográfica: nombre serif + microetiqueta */}
        <Link
          href="/"
          className="group flex flex-col leading-none"
          onClick={() => setAbierto(false)}
        >
          <span className="font-display text-2xl tracking-tight text-tinta transition-colors group-hover:text-acento">
            {NOMBRE_NEGOCIO}
          </span>
          <span className="mt-0.5 text-[0.6rem] uppercase tracking-[0.32em] text-salvia">
            Floristería a la medida
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <ul className="flex items-center gap-7">
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className={`text-sm tracking-wide transition-colors hover:text-acento ${
                    pathname === enlace.href
                      ? "font-medium text-acento"
                      : "text-piedra"
                  }`}
                >
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
          {/* CTA persistente: la acción que convierte siempre a la vista */}
          <BotonWhatsApp href={armarLinkWhatsAppGeneral()}>Pedir</BotonWhatsApp>
        </div>

        <button
          type="button"
          aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={abierto}
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setAbierto((v) => !v)}
        >
          <span
            className={`h-px w-6 bg-tinta transition-transform ${abierto ? "translate-y-[3.5px] rotate-45" : ""}`}
          />
          <span
            className={`h-px w-6 bg-tinta transition-transform ${abierto ? "-translate-y-[3.5px] -rotate-45" : ""}`}
          />
        </button>
      </nav>

      {abierto && (
        <div className="border-t border-marfil px-5 pb-6 pt-2 md:hidden">
          <ul>
            {enlaces.map((enlace) => (
              <li key={enlace.href}>
                <Link
                  href={enlace.href}
                  className={`block py-3 text-sm tracking-wide transition-colors hover:text-acento ${
                    pathname === enlace.href
                      ? "font-medium text-acento"
                      : "text-piedra"
                  }`}
                  onClick={() => setAbierto(false)}
                >
                  {enlace.etiqueta}
                </Link>
              </li>
            ))}
          </ul>
          {/* CTA también presente en el menú móvil */}
          <div className="mt-4" onClick={() => setAbierto(false)}>
            <BotonWhatsApp href={armarLinkWhatsAppGeneral()}>
              Pedir por WhatsApp
            </BotonWhatsApp>
          </div>
        </div>
      )}
    </header>
  );
}
