import type { BlogPost, Collection, Product } from "./types";

/** Imagen de marcador con tono oscuro. Reemplazables desde el panel admin. */
const img = (seed: string, w = 900, h = 1100) =>
  `https://picsum.photos/seed/vanthel-${seed}/${w}/${h}?grayscale&blur=1`;

const baseReviews = (name: string) => [
  {
    id: `${name}-r1`,
    author: "Sombra_07",
    rating: 5,
    date: "2026-05-12",
    body: "La calidad de la tela es absurda. Se siente como armadura ligera. Llegó perfecta."
  },
  {
    id: `${name}-r2`,
    author: "M. Vela",
    rating: 4,
    date: "2026-04-30",
    body: "El estampado brilla raro con poca luz, justo como prometían. Talla un poco grande."
  }
];

export const collections: Collection[] = [
  {
    id: "c1",
    slug: "raices-malditas",
    name: "Raíces Malditas",
    tagline: "Lo que el árbol enterró, nosotros lo vestimos.",
    image: img("col-raices", 1200, 800)
  },
  {
    id: "c2",
    slug: "niebla-del-claro",
    name: "Niebla del Claro",
    tagline: "Capas y sudaderas para desaparecer entre la bruma.",
    image: img("col-niebla", 1200, 800)
  },
  {
    id: "c3",
    slug: "guardianes-de-runa",
    name: "Guardianes de Runa",
    tagline: "Gorras y accesorios sellados con símbolos antiguos.",
    image: img("col-runa", 1200, 800)
  }
];

export const products: Product[] = [
  {
    id: "p1",
    slug: "playera-corteza-vanthel",
    name: "Playera Corteza de VANTHEL",
    price: 749,
    compareAt: 899,
    category: "playeras",
    gender: "unisex",
    collection: "raices-malditas",
    isNew: true,
    inStock: true,
    popularity: 96,
    colors: [
      { name: "Negro ceniza", hex: "#0d1011" },
      { name: "Verde bosque", hex: "#1f3d2b" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [img("p1a"), img("p1b"), img("p1c")],
    shortDescription: "Algodón pesado con estampado de corteza fosforescente.",
    description:
      "Playera de algodón peinado 240g/m². El estampado de corteza fue serigrafiado con tinta reactiva que capta la luz tenue del crepúsculo.",
    lore: "Tejida con el patrón exacto de la corteza del Árbol de Sandías, el primer ser que abrió los ojos en el claro.",
    material: "100% algodón orgánico 240g/m². Tintas reactivas a luz baja.",
    reviews: baseReviews("p1")
  },
  {
    id: "p2",
    slug: "sudadera-bruma-eterna",
    name: "Sudadera Bruma Eterna",
    price: 1299,
    category: "sudaderas",
    gender: "hombre",
    collection: "niebla-del-claro",
    isNew: true,
    inStock: true,
    popularity: 91,
    colors: [
      { name: "Gris tumba", hex: "#1b2225" },
      { name: "Negro", hex: "#070809" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [img("p2a"), img("p2b"), img("p2c")],
    shortDescription: "Hoodie afelpado con capucha doble y runas bordadas.",
    description:
      "Sudadera con capucha de felpa francesa 380g/m². Bordado de runas en el puño y bolsillo canguro reforzado.",
    lore: "Dicen que quien la viste en el bosque deja de proyectar sombra. Nadie ha vuelto a confirmarlo.",
    material: "80% algodón, 20% poliéster reciclado. Felpa francesa 380g/m².",
    reviews: baseReviews("p2")
  },
  {
    id: "p3",
    slug: "gorra-guardian-runa",
    name: "Gorra Guardián de Runa",
    price: 549,
    category: "gorras",
    gender: "unisex",
    collection: "guardianes-de-runa",
    inStock: true,
    popularity: 84,
    colors: [
      { name: "Negro", hex: "#070809" },
      { name: "Rojo sangre", hex: "#5c1212" }
    ],
    sizes: ["Única"],
    images: [img("p3a"), img("p3b")],
    shortDescription: "Gorra estructurada con runa bordada en hilo metálico.",
    description: "Gorra de 6 paneles, visera curva y cierre metálico. Runa de protección bordada al frente.",
    lore: "Cada runa se borda a mano durante la luna nueva. Ninguna gorra repite el mismo símbolo.",
    material: "Sarga de algodón. Bordado en hilo metálico.",
    reviews: baseReviews("p3")
  },
  {
    id: "p4",
    slug: "playera-savia-roja",
    name: "Playera Savia Roja",
    price: 799,
    category: "playeras",
    gender: "mujer",
    collection: "raices-malditas",
    inStock: true,
    popularity: 88,
    colors: [
      { name: "Negro", hex: "#070809" },
      { name: "Rojo oscuro", hex: "#5c1212" }
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [img("p4a"), img("p4b"), img("p4c")],
    shortDescription: "Corte entallado con goteo de savia carmesí.",
    description: "Playera entallada de algodón pima. El estampado simula savia escurriendo desde el cuello.",
    lore: "La savia del árbol es roja. Quien la prueba sueña con raíces durante siete noches.",
    material: "100% algodón pima.",
    reviews: baseReviews("p4")
  },
  {
    id: "p5",
    slug: "sudadera-claro-de-luna",
    name: "Sudadera Claro de Luna",
    price: 1199,
    compareAt: 1399,
    category: "sudaderas",
    gender: "mujer",
    collection: "niebla-del-claro",
    inStock: false,
    popularity: 79,
    colors: [
      { name: "Verde profundo", hex: "#0f2419" },
      { name: "Negro", hex: "#070809" }
    ],
    sizes: ["XS", "S", "M", "L"],
    images: [img("p5a"), img("p5b")],
    shortDescription: "Crewneck oversize con luna creciente reflectante.",
    description: "Sudadera cuello redondo oversize. Estampado de luna reflectante que despierta con los faros.",
    lore: "Bordada para las que caminan el claro de noche y no temen lo que las observa.",
    material: "Mezcla de algodón orgánico. Estampado reflectante 3M.",
    reviews: baseReviews("p5")
  },
  {
    id: "p6",
    slug: "gorra-niebla-baja",
    name: "Gorra Niebla Baja",
    price: 499,
    category: "gorras",
    gender: "hombre",
    collection: "niebla-del-claro",
    isNew: true,
    inStock: true,
    popularity: 72,
    colors: [{ name: "Gris niebla", hex: "#6b6f6c" }],
    sizes: ["Única"],
    images: [img("p6a"), img("p6b")],
    shortDescription: "Dad hat lavada con logo tonal bordado.",
    description: "Gorra perfil bajo, tela lavada para un acabado desgastado. Logo VANTHEL tonal bordado.",
    lore: "Del color exacto de la niebla a ras de suelo, para confundirse con ella.",
    material: "100% algodón lavado.",
    reviews: baseReviews("p6")
  },
  {
    id: "p7",
    slug: "playera-ojos-del-bosque",
    name: "Playera Ojos del Bosque",
    price: 829,
    category: "playeras",
    gender: "hombre",
    collection: "raices-malditas",
    inStock: true,
    popularity: 81,
    colors: [
      { name: "Negro", hex: "#070809" },
      { name: "Verde bosque", hex: "#1f3d2b" }
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    images: [img("p7a"), img("p7b"), img("p7c")],
    shortDescription: "Estampado integral de ojos entre las ramas.",
    description: "Playera de algodón pesado con estampado all-over de ojos ocultos entre el follaje.",
    lore: "Nunca estás solo en el claro. El estampado lo recuerda.",
    material: "100% algodón 220g/m².",
    reviews: baseReviews("p7")
  },
  {
    id: "p8",
    slug: "sudadera-raiz-profunda",
    name: "Sudadera Raíz Profunda",
    price: 1349,
    category: "sudaderas",
    gender: "unisex",
    collection: "raices-malditas",
    inStock: true,
    popularity: 87,
    colors: [
      { name: "Negro", hex: "#070809" },
      { name: "Gris tumba", hex: "#1b2225" }
    ],
    sizes: ["S", "M", "L", "XL"],
    images: [img("p8a"), img("p8b")],
    shortDescription: "Zip-hoodie con raíces bordadas que trepan la espalda.",
    description: "Sudadera con cierre completo. Bordado de raíces que asciende desde el dobladillo hasta la capucha.",
    lore: "Las raíces del árbol nunca dejan de crecer. Tampoco las de esta prenda.",
    material: "Felpa premium 400g/m². Bordado tonal.",
    reviews: baseReviews("p8")
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    slug: "nace-raices-malditas",
    title: "Nace la colección Raíces Malditas",
    excerpt: "Una cápsula tejida con el patrón exacto de la corteza del Árbol de Sandías.",
    body: "Presentamos la primera colección del universo VANTHEL. Cada pieza nace de un estudio de la corteza, la savia y las runas que rodean el claro maldito...",
    cover: img("blog-1", 1200, 700),
    date: "2026-06-01",
    author: "Casa VANTHEL",
    tag: "Colecciones"
  },
  {
    id: "b2",
    slug: "el-claro-y-la-niebla",
    title: "El claro y la niebla: cómo fotografiamos lo invisible",
    excerpt: "Detrás de cámaras de nuestra sesión nocturna en el bosque.",
    body: "Rodamos durante tres noches sin luna. La niebla no fue añadida en postproducción: el claro la entregó...",
    cover: img("blog-2", 1200, 700),
    date: "2026-05-18",
    author: "Casa VANTHEL",
    tag: "Historias"
  },
  {
    id: "b3",
    slug: "probador-virtual-ia",
    title: "Pruébate el bosque: llega el Probador Virtual con IA",
    excerpt: "Sube tu foto y mírate dentro del universo VANTHEL antes de comprar.",
    body: "Nuestro probador virtual usa modelos de try-on de última generación para mostrarte cómo cae cada prenda sobre tu cuerpo...",
    cover: img("blog-3", 1200, 700),
    date: "2026-06-20",
    author: "Casa VANTHEL",
    tag: "Tecnología"
  }
];

// ---- Helpers de acceso ----
export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
export const getRelated = (p: Product, n = 4) =>
  products.filter((x) => x.id !== p.id && (x.collection === p.collection || x.category === p.category)).slice(0, n);
export const getCollection = (slug: string) => collections.find((c) => c.slug === slug);
export const getPost = (slug: string) => blogPosts.find((b) => b.slug === slug);

export const allColors = Array.from(
  new Map(products.flatMap((p) => p.colors).map((c) => [c.name, c])).values()
);
export const allSizes = Array.from(new Set(products.flatMap((p) => p.sizes)));
