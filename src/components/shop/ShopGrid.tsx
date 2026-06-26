"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { SlidersHorizontal, X } from "lucide-react";
import { ProductCard } from "@/components/product/ProductCard";
import { allColors, allSizes, products } from "@/lib/products";
import type { Category, Gender } from "@/lib/types";
import { formatMXN, cx } from "@/lib/utils";

type SortKey = "popularidad" | "precio-asc" | "precio-desc" | "nuevos";

const categories: { key: Category; label: string }[] = [
  { key: "playeras", label: "Playeras" },
  { key: "sudaderas", label: "Sudaderas" },
  { key: "gorras", label: "Gorras" },
  { key: "accesorios", label: "Accesorios" }
];

const genders: { key: Gender; label: string }[] = [
  { key: "hombre", label: "Hombre" },
  { key: "mujer", label: "Mujer" },
  { key: "unisex", label: "Unisex" }
];

const PRICE_MAX = 1500;

export function ShopGrid() {
  const params = useSearchParams();
  const initialGender = (params.get("genero") as Gender) || null;
  const initialCategory = (params.get("categoria") as Category) || null;
  const onlyNew = params.get("nuevos") === "1";

  const [sort, setSort] = useState<SortKey>(onlyNew ? "nuevos" : "popularidad");
  const [cats, setCats] = useState<Category[]>(initialCategory ? [initialCategory] : []);
  const [gens, setGens] = useState<Gender[]>(initialGender ? [initialGender] : []);
  const [sizes, setSizes] = useState<string[]>([]);
  const [colors, setColors] = useState<string[]>([]);
  const [maxPrice, setMaxPrice] = useState(PRICE_MAX);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [mobileFilters, setMobileFilters] = useState(false);

  const toggle = <T,>(arr: T[], v: T, set: (x: T[]) => void) =>
    set(arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);

  const filtered = useMemo(() => {
    let list = products.filter((p) => {
      if (onlyNew && !p.isNew) return false;
      if (cats.length && !cats.includes(p.category)) return false;
      if (gens.length && !gens.includes(p.gender)) return false;
      if (sizes.length && !p.sizes.some((s) => sizes.includes(s))) return false;
      if (colors.length && !p.colors.some((c) => colors.includes(c.name))) return false;
      if (p.price > maxPrice) return false;
      if (inStockOnly && !p.inStock) return false;
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "precio-asc": return a.price - b.price;
        case "precio-desc": return b.price - a.price;
        case "nuevos": return Number(b.isNew) - Number(a.isNew);
        default: return b.popularity - a.popularity;
      }
    });
    return list;
  }, [cats, gens, sizes, colors, maxPrice, inStockOnly, sort, onlyNew]);

  const clearAll = () => {
    setCats([]); setGens([]); setSizes([]); setColors([]); setMaxPrice(PRICE_MAX); setInStockOnly(false);
  };

  const Filters = (
    <div className="space-y-8">
      <FilterBlock title="Categoría">
        {categories.map((c) => (
          <CheckRow key={c.key} checked={cats.includes(c.key)} onClick={() => toggle(cats, c.key, setCats)} label={c.label} />
        ))}
      </FilterBlock>

      <FilterBlock title="Género">
        {genders.map((g) => (
          <CheckRow key={g.key} checked={gens.includes(g.key)} onClick={() => toggle(gens, g.key, setGens)} label={g.label} />
        ))}
      </FilterBlock>

      <FilterBlock title="Talla">
        <div className="flex flex-wrap gap-2">
          {allSizes.map((s) => (
            <button
              key={s}
              onClick={() => toggle(sizes, s, setSizes)}
              className={cx(
                "min-w-10 rounded-sm border px-3 py-1.5 text-sm transition",
                sizes.includes(s) ? "border-forest-glow bg-forest text-bone" : "border-ink-600 text-bone-dim hover:border-forest-glow/50"
              )}
            >
              {s}
            </button>
          ))}
        </div>
      </FilterBlock>

      <FilterBlock title="Color">
        <div className="flex flex-wrap gap-3">
          {allColors.map((c) => (
            <button
              key={c.name}
              title={c.name}
              onClick={() => toggle(colors, c.name, setColors)}
              className={cx(
                "h-8 w-8 rounded-full border-2 transition",
                colors.includes(c.name) ? "border-forest-glow scale-110" : "border-ink-600"
              )}
              style={{ backgroundColor: c.hex }}
            />
          ))}
        </div>
      </FilterBlock>

      <FilterBlock title={`Precio máximo: ${formatMXN(maxPrice)}`}>
        <input
          type="range"
          min={400}
          max={PRICE_MAX}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-forest-glow"
        />
      </FilterBlock>

      <FilterBlock title="Disponibilidad">
        <CheckRow checked={inStockOnly} onClick={() => setInStockOnly((v) => !v)} label="Solo en existencia" />
      </FilterBlock>

      <button onClick={clearAll} className="btn-ghost w-full text-xs">Limpiar filtros</button>
    </div>
  );

  return (
    <div className="container-x py-12">
      <div className="mb-10">
        <p className="label-rune mb-3">Catálogo del bosque</p>
        <h1 className="font-display text-4xl text-bone sm:text-5xl">Tienda</h1>
      </div>

      <div className="flex flex-col gap-10 lg:flex-row">
        {/* Filtros desktop */}
        <aside className="hidden w-64 shrink-0 lg:block">{Filters}</aside>

        <div className="flex-1">
          <div className="mb-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileFilters(true)} className="btn-ghost px-4 py-2 text-xs lg:hidden">
                <SlidersHorizontal className="h-4 w-4" /> Filtros
              </button>
              <p className="text-sm text-ash">{filtered.length} prendas</p>
            </div>
            <div className="flex items-center gap-2">
              <label className="hidden text-xs uppercase tracking-wide text-ash sm:block">Ordenar</label>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as SortKey)}
                className="rounded-sm border border-ink-600 bg-ink-900 px-3 py-2 text-sm text-bone outline-none focus:border-forest-glow/60"
              >
                <option value="popularidad">Popularidad</option>
                <option value="precio-asc">Precio: menor a mayor</option>
                <option value="precio-desc">Precio: mayor a menor</option>
                <option value="nuevos">Novedades</option>
              </select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="card-dark py-24 text-center text-ash">
              La niebla ocultó todo. Ajusta los filtros para revelar prendas.
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-5 sm:grid-cols-3">
              {filtered.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Filtros móvil */}
      {mobileFilters && (
        <div className="fixed inset-0 z-[60] flex lg:hidden">
          <div className="flex-1 bg-ink-900/80" onClick={() => setMobileFilters(false)} />
          <div className="w-80 max-w-[85%] overflow-y-auto border-l border-ink-600 bg-ink-800 p-6">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="font-display text-lg text-bone">Filtros</h3>
              <button onClick={() => setMobileFilters(false)} aria-label="Cerrar">
                <X className="h-5 w-5 text-bone-dim" />
              </button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  );
}

function FilterBlock({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h4 className="label-rune mb-3">{title}</h4>
      <div className="space-y-2">{children}</div>
    </div>
  );
}

function CheckRow({ checked, onClick, label }: { checked: boolean; onClick: () => void; label: string }) {
  return (
    <button onClick={onClick} className="flex w-full items-center gap-3 text-left text-sm text-bone-dim transition hover:text-bone">
      <span className={cx("flex h-4 w-4 items-center justify-center rounded-sm border", checked ? "border-forest-glow bg-forest" : "border-ink-600")}>
        {checked && <span className="h-1.5 w-1.5 rounded-[1px] bg-bone" />}
      </span>
      {label}
    </button>
  );
}
