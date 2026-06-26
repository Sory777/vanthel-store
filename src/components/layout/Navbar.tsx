"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Heart, Menu, Search, ShoppingBag, Sparkles, User, X } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SearchOverlay } from "./SearchOverlay";
import { useCart, useFavorites } from "@/lib/store";
import { cx } from "@/lib/utils";

const NAV: { label: string; href: string; accent?: boolean }[] = [
  { label: "Inicio", href: "/" },
  { label: "Tienda", href: "/tienda" },
  { label: "Hombre", href: "/tienda?genero=hombre" },
  { label: "Mujer", href: "/tienda?genero=mujer" },
  { label: "Nuevos", href: "/tienda?nuevos=1" },
  { label: "Colecciones", href: "/colecciones" },
  { label: "Accesorios", href: "/tienda?categoria=accesorios" },
  { label: "Probador Virtual", href: "/probador-virtual", accent: true },
  { label: "Galería", href: "/galeria" },
  { label: "Historia", href: "/historia" },
  { label: "Blog", href: "/blog" },
  { label: "FAQ", href: "/faq" },
  { label: "Contacto", href: "/contacto" }
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  const cartCount = useCart((s) => s.count());
  const favCount = useFavorites((s) => s.ids.length);

  useEffect(() => setMounted(true), []);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <>
      <header
        className={cx(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled ? "border-b border-ink-600 bg-ink-900/85 backdrop-blur-xl" : "bg-gradient-to-b from-ink-900/80 to-transparent"
        )}
      >
        <div className="container-x flex h-20 items-center justify-between gap-4">
          <Logo compact={scrolled} />

          {/* Menú principal (desktop) */}
          <nav className="hidden items-center gap-5 xl:flex">
            {NAV.slice(0, 9).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "link-nav whitespace-nowrap",
                  item.accent && "flex items-center gap-1 text-forest-glow hover:text-forest-glow"
                )}
              >
                {item.accent && <Sparkles className="h-3.5 w-3.5" />}
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Acciones */}
          <div className="flex items-center gap-1.5">
            <IconBtn label="Buscar" onClick={() => setSearchOpen(true)}>
              <Search className="h-5 w-5" />
            </IconBtn>
            <IconBtn label="Mi cuenta" href="/cuenta">
              <User className="h-5 w-5" />
            </IconBtn>
            <IconBtn label="Favoritos" href="/favoritos" badge={mounted ? favCount : 0}>
              <Heart className="h-5 w-5" />
            </IconBtn>
            <IconBtn label="Carrito" href="/carrito" badge={mounted ? cartCount : 0}>
              <ShoppingBag className="h-5 w-5" />
            </IconBtn>
            <button
              className="ml-1 text-bone xl:hidden"
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Abrir menú"
            >
              {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Submenú de pestañas secundarias (desktop) */}
        <div className="hidden border-t border-ink-600/50 xl:block">
          <div className="container-x flex h-10 items-center gap-6">
            {NAV.slice(9).map((item) => (
              <Link key={item.href} href={item.href} className="link-nav text-xs">
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="link-nav ml-auto text-xs text-blood-glow hover:text-blood-light">
              Panel Admin
            </Link>
          </div>
        </div>
      </header>

      {/* Menú móvil */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-ink-900/97 pt-24 backdrop-blur-xl xl:hidden">
          <nav className="container-x flex flex-col gap-1 overflow-y-auto pb-10">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cx(
                  "border-b border-ink-700 py-4 font-display text-xl tracking-wide",
                  item.accent ? "text-forest-glow" : "text-bone"
                )}
              >
                {item.label}
              </Link>
            ))}
            <Link href="/admin" className="border-b border-ink-700 py-4 font-display text-xl text-blood-glow">
              Panel Admin
            </Link>
          </nav>
        </div>
      )}

      {searchOpen && <SearchOverlay onClose={() => setSearchOpen(false)} />}
    </>
  );
}

function IconBtn({
  children,
  label,
  href,
  onClick,
  badge
}: {
  children: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  badge?: number;
}) {
  const inner = (
    <span className="relative flex h-10 w-10 items-center justify-center rounded-full text-bone-dim transition hover:bg-ink-700 hover:text-forest-glow">
      {children}
      {badge ? (
        <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blood px-1 text-[0.65rem] font-semibold text-bone">
          {badge}
        </span>
      ) : null}
    </span>
  );
  return href ? (
    <Link href={href} aria-label={label}>
      {inner}
    </Link>
  ) : (
    <button onClick={onClick} aria-label={label}>
      {inner}
    </button>
  );
}
