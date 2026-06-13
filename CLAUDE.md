# CLAUDE.md — Proyecto Floristería

## Qué es este proyecto

Sitio web **vitrina** para una floristería a la medida. No es una tienda
genérica de flores: el valor central es que **el cliente define su presupuesto
y la página le sugiere ramos curados que caben en ese rango**, en lugar de
mostrarle precios fijos y dejarlo perdido.

El negocio atiende dos extremos con el mismo enfoque:
- Clientes con presupuesto ajustado que quieren algo bonito y honesto en precio.
- Clientes que pueden pagar más y buscan ramos elaborados o arreglos para eventos.

En esta primera versión **no hay pagos en línea ni cuentas de usuario**. El
pedido se cierra por WhatsApp.

## Diferenciador central: el configurador de presupuesto

Es la pieza más importante de la página. Flujo:

1. El cliente elige un **rango de precio**.
2. Elige una **ocasión** (amor, cumpleaños, condolencias, agradecimiento, eventos).
3. Opcionalmente filtra por **estilo o color**.
4. La página le muestra **2 a 4 ramos sugeridos** dentro de ese presupuesto,
   cada uno con foto, qué incluye y precio exacto.

La idea es guiar sin abrumar: pocas opciones bien elegidas, no un catálogo
infinito. Más adelante se podrá agregar un "modo constructor" (elegir flores
base y ver el precio en vivo), pero NO en esta versión.

## Stack técnico

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** para estilos
- Sin backend ni base de datos: los ramos viven en un archivo de datos local
  (`src/data/ramos.ts`)
- Pedido por **WhatsApp**: enlace `https://wa.me/<numero>?text=<mensaje>` con el
  mensaje pre-llenado según el ramo elegido
- Deploy pensado para **Vercel**

## Estructura propuesta

```
src/
  app/
    page.tsx              # Inicio (landing)
    configurador/         # El configurador de presupuesto
    galeria/              # Catálogo por ocasión y estilo
    eventos/              # Línea premium / eventos
    historia/             # La historia del emprendimiento
    layout.tsx
  components/             # Componentes reutilizables (cards, botones, etc.)
  data/
    ramos.ts              # Datos de muestra de los ramos
  lib/
    whatsapp.ts           # Función que arma el enlace de WhatsApp
  config.ts              # Número de WhatsApp y constantes del negocio
```

## Modelo de datos de un ramo

Cada ramo de muestra debe tener al menos:

```ts
{
  id: string
  nombre: string
  ocasion: "amor" | "cumpleanos" | "condolencias" | "agradecimiento" | "eventos"
  estilo: string        // ej. "romántico", "campestre", "minimalista"
  colores: string[]     // ej. ["rojo", "blanco"]
  precio: number        // en COP
  incluye: string       // qué trae el ramo
  imagen: string        // ruta a imagen placeholder por ahora
}
```

## Rangos de precio (de muestra, reemplazar luego)

- Económico: menos de $40.000
- Medio: $40.000 – $80.000
- Premium: $80.000 – $150.000
- Lujo / eventos: más de $150.000

Todos los precios y ramos de esta versión son **ejemplos de muestra**. Se
reemplazarán por los reales más adelante.

## Lineamientos de diseño (el lujo se tiene que reflejar)

La página es parte del producto: si se ve elegante, justifica los precios altos
y genera confianza. Buscar:

- Paleta sobria y elegante (tonos neutros, un acento de color), nada saturado.
- Tipografía serif para títulos + sans legible para el cuerpo.
- Mucho espacio en blanco, fotografía grande a buena calidad.
- Animaciones y transiciones sutiles, nunca recargadas.
- Diseño totalmente responsive (la mayoría entrará desde el celular).
- La sección de eventos debe sentirse más premium que el resto.

## Lo que NO hacer en esta versión

- Nada de pagos en línea, pasarelas, ni carrito de compra real.
- Nada de cuentas de usuario ni login.
- No inventar un número de WhatsApp: dejar un placeholder en `config.ts` para
  reemplazar.
- No sobrecargar el configurador con demasiadas opciones.
