import type { Ocasion } from "@/types";

export type { Ocasion };

export interface Ramo {
  id: string;
  nombre: string;
  ocasion: Ocasion;
  estilo: string;
  colores: string[];
  precio: number; // en COP
  incluye: string;
  imagen: string;
}

export const RAMOS: Ramo[] = [

  // ─── Muestras — foto placeholder SVG (pendiente foto real) ───────────────

  {
    id: "girasoles-sencillo",
    nombre: "Sol de la Mañana",
    ocasion: "agradecimiento",
    estilo: "campestre",
    colores: ["amarillo", "verde"],
    precio: 35_000,
    incluye: "5 girasoles frescos, follaje de eucalipto y papel kraft con cinta de yute.",
    imagen: "/ramos/girasoles-sencillo.svg",
  },
  {
    id: "tulipanes-mini",
    nombre: "Brisa Rosada",
    ocasion: "cumpleanos",
    estilo: "minimalista",
    colores: ["rosado", "blanco"],
    precio: 38_000,
    incluye: "7 tulipanes rosados, envoltura en papel seda blanco y tarjeta escrita a mano.",
    imagen: "/ramos/tulipanes-mini.svg",
  },
  {
    id: "campestre-mixto",
    nombre: "Campo Alegre",
    ocasion: "cumpleanos",
    estilo: "campestre",
    colores: ["amarillo", "naranja", "blanco"],
    precio: 55_000,
    incluye: "Mezcla de gerberas, astromelias y margaritas con follaje silvestre en canasta artesanal.",
    imagen: "/ramos/campestre-mixto.svg",
  },
  {
    id: "lirios-blancos",
    nombre: "Paz Serena",
    ocasion: "condolencias",
    estilo: "clásico",
    colores: ["blanco", "verde"],
    precio: 70_000,
    incluye: "6 lirios blancos orientales, follaje de ruscus y envoltura sobria con cinta blanca.",
    imagen: "/ramos/lirios-blancos.svg",
  },
  {
    id: "peonias-premium",
    nombre: "Susurro de Peonías",
    ocasion: "amor",
    estilo: "romántico",
    colores: ["rosado", "blanco"],
    precio: 120_000,
    incluye: "Peonías importadas, rosas de jardín y eucalipto plateado en caja rígida con lazo de seda.",
    imagen: "/ramos/peonias-premium.svg",
  },
  {
    id: "corona-funebre",
    nombre: "Eterno Descanso",
    ocasion: "condolencias",
    estilo: "clásico",
    colores: ["blanco", "verde"],
    precio: 160_000,
    incluye: "Corona fúnebre de crisantemos y lirios blancos con base de follaje, cinta personalizada.",
    imagen: "/ramos/corona-funebre.svg",
  },
  {
    id: "centro-eventos",
    nombre: "Mesa Imperial",
    ocasion: "eventos",
    estilo: "elegante",
    colores: ["blanco", "verde", "rosado"],
    precio: 250_000,
    incluye: "Arreglo central de gran formato: rosas, hortensias y follajes finos en base dorada. Ideal para bodas.",
    imagen: "/ramos/centro-eventos.svg",
  },
  {
    id: "rincon-eventos",
    nombre: "Rincón de Ensueño",
    ocasion: "eventos",
    estilo: "romántico",
    colores: ["rosado", "blanco"],
    precio: 140_000,
    incluye: "Arreglo decorativo para recepción: rosas, clavel verde y velo de novia en jarrón de vidrio.",
    imagen: "/ramos/rincon-eventos.svg",
  },
  {
    id: "serenidad-blanca",
    nombre: "Serenidad Blanca",
    ocasion: "condolencias",
    estilo: "clásico",
    colores: ["blanco", "verde"],
    precio: 90_000,
    incluye: "Corona de lirios blancos, crisantemos y follaje de ruscus sobre base floral. Entrega coordinada directamente con la familia.",
    imagen: "/ramos/orquideas-elegante.svg",
  },
  {
    id: "jardin-de-paz",
    nombre: "Jardín de Paz",
    ocasion: "condolencias",
    estilo: "campestre",
    colores: ["blanco", "verde", "rosado"],
    precio: 55_000,
    incluye: "Canasto fúnebre con flores blancas y rosadas, follaje natural y musgo. Arreglo sobrio y cálido para acompañar con respeto.",
    imagen: "/ramos/rosas-docena.svg",
  },

  // ─── Productos con foto real ──────────────────────────────────────────────
  // Pendientes de asignar: Ramo5.jpg y Ramo7.jpg (esperando definición de producto)

  {
    id: "luz-de-verano",
    nombre: "Luz de Verano",
    ocasion: "agradecimiento",
    estilo: "campestre",
    colores: ["amarillo", "blanco"],
    precio: 95_000,
    incluye: "Gran bouquet de girasoles frescos con gypsophila, mariposas decorativas y envoltura satinada blanca.",
    imagen: "/ramos/Ramo_Girasoles.jpg",
  },
  {
    id: "abrazo-de-rosas",
    nombre: "Abrazo de Rosas",
    ocasion: "cumpleanos",
    estilo: "romántico",
    colores: ["rosado", "blanco"],
    precio: 100_000,
    incluye: "Bouquet de rosas bicolor con gypsophila y mariposas decorativas, envuelto en papel rosado y acompañado de osito de peluche.",
    imagen: "/ramos/Ramo2.jpg",
  },
  {
    id: "vuelo-rosado",
    nombre: "Vuelo Rosado",
    ocasion: "cumpleanos",
    estilo: "romántico",
    colores: ["rosado"],
    precio: 65_000,
    incluye: "Arreglo en caja redonda rosa con rosas rosadas frescas y dos globos corazón incluidos.",
    imagen: "/ramos/ramo3.jpg",
  },
  {
    id: "dulce-tentacion",
    nombre: "Dulce Tentación",
    ocasion: "amor",
    estilo: "romántico",
    colores: ["rosado", "lila", "blanco"],
    precio: 110_000,
    incluye: "Bouquet de rosas en tonos rosados y lilas con gypsophila, caja de chocolates Ferrero Rocher en el centro y tarjeta de dedicatoria personalizada.",
    imagen: "/ramos/Ramo4.jpg",
  },
  {
    id: "corazon-escarlata",
    nombre: "Corazón Escarlata",
    ocasion: "amor",
    estilo: "romántico",
    colores: ["rojo"],
    precio: 75_000,
    incluye: "Arreglo en caja corazón negra con rosas rojas frescas y lazo satinado blanco.",
    imagen: "/ramos/Ramo6.jpg",
  },
  {
    id: "circulo-eterno",
    nombre: "Círculo Eterno",
    ocasion: "cumpleanos",
    estilo: "romántico",
    colores: ["rojo", "blanco"],
    precio: 120_000,
    incluye: "Gran bouquet redondo de rosas rojas con corona de gypsophila, cinta satinada con tu dedicatoria personalizada y lazo.",
    imagen: "/ramos/Ramo8.jpg",
  },
];
