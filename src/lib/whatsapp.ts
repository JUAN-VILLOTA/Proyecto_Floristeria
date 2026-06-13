import { NOMBRE_NEGOCIO, WHATSAPP_NUMBER } from "@/config";
import type { Ramo } from "@/data/ramos";
import { formatearPrecio } from "@/lib/formato";

function linkWhatsApp(mensaje: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
}

export function armarLinkWhatsApp(ramo: Ramo): string {
  const mensaje =
    `¡Hola, ${NOMBRE_NEGOCIO}! 🌸 Me interesa el ramo *${ramo.nombre}* ` +
    `(${formatearPrecio(ramo.precio)}). ¿Está disponible?`;
  return linkWhatsApp(mensaje);
}

export function armarLinkWhatsAppGeneral(
  mensaje = `¡Hola, ${NOMBRE_NEGOCIO}! 🌸 Quiero pedir un arreglo a la medida.`
): string {
  return linkWhatsApp(mensaje);
}
