"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useFavorites } from "@/lib/store";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

export default function FavoritesPage() {
  const fav = useFavorites();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return <div className="container-x py-32 text-center text-ash">Cargando favoritos...</div>;

  const items = products.filter((p) => fav.ids.includes(p.id));

  return (
    <div className="container-x py-12">
      <div className="mb-10 flex items-center justify-between">
        <div>
          <p className="label-rune mb-3">Tu grimorio personal</p>
          <h1 className="font-display text-4xl text-bone">Favoritos</h1>
        </div>
        {items.length > 0 && (
          <button onClick={fav.clear} className="text-sm text-ash hover:text-blood-glow">Vaciar</button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="flex min-h-[40vh] flex-col items-center justify-center text-center">
          <Heart className="h-16 w-16 text-ink-600" />
          <h2 className="mt-6 font-display text-2xl text-bone">Aún no marcas favoritos</h2>
          <p className="mt-2 text-bone-dim">Guarda las prendas que te llaman desde el bosque.</p>
          <Link href="/tienda" className="btn-primary mt-8">Explorar la tienda</Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {items.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      )}
    </div>
  );
}
