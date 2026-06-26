"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Search, X } from "lucide-react";
import { products } from "@/lib/products";
import { formatMXN } from "@/lib/utils";

export function SearchOverlay({ onClose }: { onClose: () => void }) {
  const [q, setQ] = useState("");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(term) ||
          p.collection.toLowerCase().includes(term) ||
          p.category.toLowerCase().includes(term) ||
          p.shortDescription.toLowerCase().includes(term)
      )
      .slice(0, 6);
  }, [q]);

  const suggestions = ["Playeras", "Sudaderas", "Gorras", "Raíces Malditas", "Nuevos lanzamientos"];

  return (
    <div className="fixed inset-0 z-[60] flex justify-center bg-ink-900/90 backdrop-blur-md" onClick={onClose}>
      <div
        className="container-x mt-24 h-fit max-w-2xl animate-risein rounded-md border border-ink-600 bg-ink-800/95 p-5 shadow-glow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-ink-600 pb-4">
          <Search className="h-5 w-5 text-forest-glow" />
          <input
            autoFocus
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Busca prendas, colecciones, runas..."
            className="w-full bg-transparent text-lg text-bone outline-none placeholder:text-ash"
          />
          <button onClick={onClose} aria-label="Cerrar búsqueda" className="text-ash hover:text-bone">
            <X className="h-5 w-5" />
          </button>
        </div>

        {!q && (
          <div className="mt-5">
            <p className="label-rune mb-3">Sugerencias</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((s) => (
                <button
                  key={s}
                  onClick={() => setQ(s)}
                  className="rounded-full border border-ink-600 px-4 py-1.5 text-sm text-bone-dim transition hover:border-forest-glow/60 hover:text-forest-glow"
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        )}

        {q && (
          <div className="mt-4 space-y-1">
            {results.length === 0 && <p className="py-6 text-center text-ash">El bosque no devuelve eco para “{q}”.</p>}
            {results.map((p) => (
              <Link
                key={p.id}
                href={`/producto/${p.slug}`}
                onClick={onClose}
                className="flex items-center gap-4 rounded-sm p-2 transition hover:bg-ink-700"
              >
                <div className="relative h-14 w-12 shrink-0 overflow-hidden rounded-sm bg-ink-900">
                  <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="48px" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-bone">{p.name}</p>
                  <p className="text-xs uppercase tracking-wide text-ash">{p.category}</p>
                </div>
                <span className="text-forest-glow">{formatMXN(p.price)}</span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
