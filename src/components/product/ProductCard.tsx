"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";
import type { Product } from "@/lib/types";
import { useFavorites } from "@/lib/store";
import { formatMXN, cx } from "@/lib/utils";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const fav = useFavorites();
  const isFav = fav.ids.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group relative"
    >
      <Link href={`/producto/${product.slug}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-md border border-ink-600 bg-ink-800">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width:768px) 50vw, 25vw"
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          />
          {product.images[1] && (
            <Image
              src={product.images[1]}
              alt=""
              fill
              sizes="(max-width:768px) 50vw, 25vw"
              className="object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-ink-900/70 via-transparent to-transparent opacity-60" />

          {/* Etiquetas */}
          <div className="absolute left-3 top-3 flex flex-col gap-1.5">
            {product.isNew && (
              <span className="rounded-sm bg-forest px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-bone">
                Nuevo
              </span>
            )}
            {product.compareAt && (
              <span className="rounded-sm bg-blood px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-bone">
                Oferta
              </span>
            )}
            {!product.inStock && (
              <span className="rounded-sm bg-ink-600 px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-bone-dim">
                Agotado
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Favorito */}
      <button
        onClick={() => fav.toggle(product.id)}
        aria-label="Agregar a favoritos"
        className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-ink-900/70 backdrop-blur transition hover:bg-ink-700"
      >
        <Heart className={cx("h-4 w-4", isFav ? "fill-blood-glow text-blood-glow" : "text-bone-dim")} />
      </button>

      <div className="mt-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <Link href={`/producto/${product.slug}`}>
            <h3 className="truncate font-display text-sm tracking-wide text-bone transition group-hover:text-forest-glow">
              {product.name}
            </h3>
          </Link>
          <p className="mt-0.5 text-xs uppercase tracking-wide text-ash">{product.category}</p>
        </div>
        <div className="text-right">
          <p className="text-sm text-bone">{formatMXN(product.price)}</p>
          {product.compareAt && <p className="text-xs text-ash line-through">{formatMXN(product.compareAt)}</p>}
        </div>
      </div>
    </motion.div>
  );
}
