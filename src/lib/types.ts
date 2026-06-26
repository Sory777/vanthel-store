export type Gender = "hombre" | "mujer" | "unisex";
export type Category = "playeras" | "sudaderas" | "gorras" | "accesorios";

export interface Review {
  id: string;
  author: string;
  rating: number; // 1-5
  date: string;
  body: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  price: number;
  compareAt?: number;
  category: Category;
  gender: Gender;
  collection: string;
  isNew?: boolean;
  inStock: boolean;
  popularity: number; // 0-100
  colors: { name: string; hex: string }[];
  sizes: string[];
  images: string[];
  video?: string;
  shortDescription: string;
  description: string;
  lore: string; // historia de la prenda
  material: string;
  reviews: Review[];
}

export interface Collection {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  image: string;
}

export interface CartLine {
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  qty: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string;
  cover: string;
  date: string;
  author: string;
  tag: string;
}
