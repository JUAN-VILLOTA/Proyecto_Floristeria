export type Ocasion =
  | "amor"
  | "cumpleanos"
  | "condolencias"
  | "agradecimiento"
  | "eventos";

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

// Datos de MUESTRA: precios y ramos de ejemplo, se reemplazarán por los reales.
export const RAMOS: Ramo[] = [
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
    id: "rosas-docena",
    nombre: "Clásico Escarlata",
    ocasion: "amor",
    estilo: "romántico",
    colores: ["rojo"],
    precio: 65_000,
    incluye: "12 rosas rojas de tallo largo, gypsophila, envoltura negra mate y lazo satinado.",
    imagen: "/ramos/rosas-docena.svg",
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
    id: "orquideas-elegante",
    nombre: "Orquídea Imperial",
    ocasion: "agradecimiento",
    estilo: "elegante",
    colores: ["morado", "blanco"],
    precio: 95_000,
    incluye: "Orquídea phalaenopsis de dos varas en matera de cerámica blanca con musgo natural.",
    imagen: "/ramos/orquideas-elegante.svg",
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
];
