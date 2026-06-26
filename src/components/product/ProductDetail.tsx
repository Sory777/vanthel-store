"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Heart, Minus, Plus, Share2, ShoppingBag, Truck, Undo2 } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart, useFavorites } from "@/lib/store";
import { Stars } from "@/components/ui/Stars";
import { formatMXN, cx } from "@/lib/utils";

const SIZE_GUIDE = [
  { size: "S", chest: "92-97", length: "70" },
  { size: "M", chest: "98-103", length: "72" },
  { size: "L", chest: "104-109", length: "74" },
  { size: "XL", chest: "110-115", length: "76" },
  { size: "XXL", chest: "116-121", length: "78" }
];

export function ProductDetail({ product }: { product: Product }) {
  const cart = useCart();
  const fav = useFavorites();
  const isFav = fav.ids.includes(product.id);

  const [activeImg, setActiveImg] = useState(0);
  const [size, setSize] = useState<string | null>(product.sizes.length === 1 ? product.sizes[0] : null);
  const [color, setColor] = useState(product.colors[0].name);
  const [qty, setQty] = useState(1);
  const [zoom, setZoom] = useState(false);
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [showGuide, setShowGuide] = useState(false);
  const [added, setAdded] = useState(false);
  const [tab, setTab] = useState<"desc" | "lore" | "material" | "reviews">("desc");

  const avgRating = product.reviews.reduce((s, r) => s + r.rating, 0) / (product.reviews.length || 1);

  const handleAdd = () => {
    if (!size) return;
    cart.add(product, size, color, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const share = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (navigator.share) {
      try { await navigator.share({ title: product.name, url }); } catch { /* cancelado */ }
    } else {
      navigator.clipboard.writeText(url);
    }
  };

  return (
    <div className="container-x py-10">
      <nav className="mb-8 text-xs text-ash">
        <Link href="/tienda" className="hover:text-bone">Tienda</Link>
        <span className="mx-2">/</span>
        <span className="capitalize">{product.category}</span>
        <span className="mx-2">/</span>
        <span className="text-bone-dim">{product.name}</span>
      </nav>

      <div className="grid gap-12 lg:grid-cols-2">
        {/* Galería */}
        <div className="flex flex-col-reverse gap-4 sm:flex-row">
          <div className="flex gap-3 sm:flex-col">
            {product.images.map((src, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={cx(
                  "relative h-20 w-16 overflow-hidden rounded-sm border transition",
                  activeImg === i ? "border-forest-glow" : "border-ink-600 opacity-60 hover:opacity-100"
                )}
              >
                <Image src={src} alt="" fill className="object-cover" sizes="64px" />
              </button>
            ))}
          </div>

          <div
            className="relative aspect-[4/5] flex-1 cursor-zoom-in overflow-hidden rounded-md border border-ink-600 bg-ink-800"
            onMouseEnter={() => setZoom(true)}
            onMouseLeave={() => setZoom(false)}
            onMouseMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setPos({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
            }}
          >
            <Image
              src={product.images[activeImg]}
              alt={product.name}
              fill
              priority
              sizes="(max-width:1024px) 100vw, 50vw"
              className={cx("object-cover transition-transform duration-200", zoom ? "scale-[1.8]" : "scale-100")}
              style={zoom ? { transformOrigin: `${pos.x}% ${pos.y}%` } : undefined}
            />
            <span className="absolute bottom-3 right-3 rounded-sm bg-ink-900/70 px-2 py-1 text-[0.65rem] uppercase tracking-wide text-bone-dim backdrop-blur">
              Pasa el cursor para zoom
            </span>
          </div>
        </div>

        {/* Info */}
        <div>
          <div className="flex items-center gap-3">
            {product.isNew && <span className="rounded-sm bg-forest px-2 py-1 text-[0.6rem] font-semibold uppercase tracking-[0.2em]">Nuevo</span>}
            <span className="label-rune">{product.collection.replace(/-/g, " ")}</span>
          </div>

          <h1 className="mt-3 font-display text-3xl text-bone sm:text-4xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <Stars value={avgRating} />
            <span className="text-sm text-ash">{product.reviews.length} reseñas</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="font-display text-3xl text-forest-glow text-glow">{formatMXN(product.price)}</span>
            {product.compareAt && <span className="text-lg text-ash line-through">{formatMXN(product.compareAt)}</span>}
          </div>

          <p className="mt-5 text-bone-dim">{product.shortDescription}</p>

          {/* Color */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="label-rune">Color: <span className="text-bone-dim">{color}</span></span>
            </div>
            <div className="flex gap-3">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  title={c.name}
                  onClick={() => setColor(c.name)}
                  className={cx("h-9 w-9 rounded-full border-2 transition", color === c.name ? "border-forest-glow scale-110" : "border-ink-600")}
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          </div>

          {/* Talla */}
          <div className="mt-7">
            <div className="mb-3 flex items-center justify-between">
              <span className="label-rune">Talla</span>
              <button onClick={() => setShowGuide(true)} className="text-xs text-forest-glow underline-offset-2 hover:underline">
                Tabla de tallas
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((s) => (
                <button
                  key={s}
                  onClick={() => setSize(s)}
                  className={cx(
                    "min-w-12 rounded-sm border px-4 py-2.5 text-sm transition",
                    size === s ? "border-forest-glow bg-forest text-bone" : "border-ink-600 text-bone-dim hover:border-forest-glow/50"
                  )}
                >
                  {s}
                </button>
              ))}
            </div>
            {!size && <p className="mt-2 text-xs text-blood-glow">Selecciona una talla.</p>}
          </div>

          {/* Cantidad + acciones */}
          <div className="mt-7 flex items-center gap-4">
            <div className="flex items-center rounded-sm border border-ink-600">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 text-bone-dim hover:text-bone" aria-label="Menos"><Minus className="h-4 w-4" /></button>
              <span className="w-10 text-center text-bone">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3 text-bone-dim hover:text-bone" aria-label="Más"><Plus className="h-4 w-4" /></button>
            </div>
            <button
              onClick={() => fav.toggle(product.id)}
              className="flex h-12 w-12 items-center justify-center rounded-sm border border-ink-600 transition hover:border-blood-glow/60"
              aria-label="Favorito"
            >
              <Heart className={cx("h-5 w-5", isFav ? "fill-blood-glow text-blood-glow" : "text-bone-dim")} />
            </button>
            <button onClick={share} className="flex h-12 w-12 items-center justify-center rounded-sm border border-ink-600 text-bone-dim transition hover:border-forest-glow/60 hover:text-forest-glow" aria-label="Compartir">
              <Share2 className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <button onClick={handleAdd} disabled={!product.inStock || !size} className="btn-ghost flex-1">
              {added ? <><Check className="h-4 w-4" /> Agregado</> : <><ShoppingBag className="h-4 w-4" /> Agregar al carrito</>}
            </button>
            <Link
              href={product.inStock && size ? "/checkout" : "#"}
              onClick={(e) => {
                if (!size || !product.inStock) { e.preventDefault(); return; }
                cart.add(product, size, color, qty);
              }}
              className={cx("btn-primary flex-1", (!product.inStock || !size) && "pointer-events-none opacity-50")}
            >
              {product.inStock ? "Comprar ahora" : "Agotado"}
            </Link>
          </div>

          {/* Garantías */}
          <div className="mt-7 space-y-2 border-t border-ink-600 pt-6 text-sm text-bone-dim">
            <p className="flex items-center gap-2"><Truck className="h-4 w-4 text-forest-glow" /> Envío gratis en pedidos superiores a {formatMXN(1499)}</p>
            <p className="flex items-center gap-2"><Undo2 className="h-4 w-4 text-forest-glow" /> 30 días para cambios y devoluciones</p>
          </div>
        </div>
      </div>

      {/* Pestañas de info */}
      <div className="mt-16 max-w-3xl">
        <div className="flex flex-wrap gap-6 border-b border-ink-600">
          {([["desc", "Descripción"], ["lore", "Historia de la prenda"], ["material", "Material"], ["reviews", `Reseñas (${product.reviews.length})`]] as const).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={cx("pb-3 text-sm uppercase tracking-wide transition", tab === key ? "border-b-2 border-forest-glow text-bone" : "text-ash hover:text-bone-dim")}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="py-7 text-bone-dim">
          {tab === "desc" && <p className="leading-relaxed">{product.description}</p>}
          {tab === "lore" && <p className="italic leading-relaxed text-bone-dim">{product.lore}</p>}
          {tab === "material" && <p className="leading-relaxed">{product.material}</p>}
          {tab === "reviews" && (
            <div className="space-y-6">
              {product.reviews.map((r) => (
                <div key={r.id} className="border-b border-ink-700 pb-5">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-bone">{r.author}</span>
                    <span className="text-xs text-ash">{r.date}</span>
                  </div>
                  <div className="mt-1"><Stars value={r.rating} /></div>
                  <p className="mt-2">{r.body}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Tabla de tallas modal */}
      <AnimatePresence>
        {showGuide && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center bg-ink-900/90 p-4 backdrop-blur"
            onClick={() => setShowGuide(false)}
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="card-dark w-full max-w-md p-7" onClick={(e) => e.stopPropagation()}
            >
              <h3 className="font-display text-xl text-bone">Tabla de tallas (cm)</h3>
              <table className="mt-5 w-full text-sm">
                <thead>
                  <tr className="text-left text-ash">
                    <th className="pb-2">Talla</th><th className="pb-2">Pecho</th><th className="pb-2">Largo</th>
                  </tr>
                </thead>
                <tbody className="text-bone-dim">
                  {SIZE_GUIDE.map((row) => (
                    <tr key={row.size} className="border-t border-ink-700">
                      <td className="py-2 font-medium text-bone">{row.size}</td>
                      <td className="py-2">{row.chest}</td>
                      <td className="py-2">{row.length}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button onClick={() => setShowGuide(false)} className="btn-ghost mt-6 w-full text-xs">Cerrar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
