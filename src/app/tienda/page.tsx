import { Suspense } from "react";
import type { Metadata } from "next";
import { ShopGrid } from "@/components/shop/ShopGrid";

export const metadata: Metadata = {
  title: "Tienda",
  description: "Explora playeras, sudaderas y gorras del universo VANTHEL. Filtra por talla, color, categoría y disponibilidad."
};

export default function TiendaPage() {
  return (
    <Suspense fallback={<div className="container-x py-24 text-center text-ash">Invocando el catálogo...</div>}>
      <ShopGrid />
    </Suspense>
  );
}
