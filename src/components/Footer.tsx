import Link from "next/link";
import { NOMBRE_NEGOCIO } from "@/config";
import { armarLinkWhatsAppGeneral } from "@/lib/whatsapp";
import BotonWhatsApp from "@/components/BotonWhatsApp";

export default function Footer() {
  return (
    <footer className="border-t border-marfil bg-marfil/50">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-12 md:grid-cols-3">
        <div>
          <p className="font-display text-2xl text-tinta">{NOMBRE_NEGOCIO}</p>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-piedra">
            Ramos a la medida de tu presupuesto y de la ocasión. Flores frescas,
            diseño honesto.
          </p>
        </div>

        <nav aria-label="Enlaces del sitio">
          <p className="text-xs font-medium uppercase tracking-widest text-piedra">
            Explora
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link href="/configurador" className="text-piedra transition-colors hover:text-acento">
                Configurador de presupuesto
              </Link>
            </li>
            <li>
              <Link href="/galeria" className="text-piedra transition-colors hover:text-acento">
                Galería
              </Link>
            </li>
            <li>
              <Link href="/eventos" className="text-piedra transition-colors hover:text-acento">
                Eventos
              </Link>
            </li>
            <li>
              <Link href="/historia" className="text-piedra transition-colors hover:text-acento">
                Nuestra historia
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-piedra">
            Pedidos
          </p>
          <p className="mt-3 text-sm leading-relaxed text-piedra">
            Todos los pedidos se confirman por WhatsApp, sin pagos en línea.
          </p>
          <div className="mt-4">
            <BotonWhatsApp href={armarLinkWhatsAppGeneral()}>
              Escríbenos por WhatsApp
            </BotonWhatsApp>
          </div>
        </div>
      </div>
      <p className="border-t border-marfil py-4 text-center text-xs text-piedra">
        © {new Date().getFullYear()} {NOMBRE_NEGOCIO}. Hecho con flores frescas.
      </p>
    </footer>
  );
}
