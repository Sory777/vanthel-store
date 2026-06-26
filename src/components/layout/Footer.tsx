"use client";

import Link from "next/link";
import { useState } from "react";
import { Instagram, Facebook, Youtube, Send } from "lucide-react";
import { Logo } from "@/components/brand/Logo";

const cols = [
  {
    title: "Tienda",
    links: [
      { label: "Playeras", href: "/tienda?categoria=playeras" },
      { label: "Sudaderas", href: "/tienda?categoria=sudaderas" },
      { label: "Gorras", href: "/tienda?categoria=gorras" },
      { label: "Nuevos lanzamientos", href: "/tienda?nuevos=1" },
      { label: "Colecciones", href: "/colecciones" }
    ]
  },
  {
    title: "Universo",
    links: [
      { label: "Historia de VANTHEL", href: "/historia" },
      { label: "Galería", href: "/galeria" },
      { label: "Blog", href: "/blog" },
      { label: "Probador Virtual", href: "/probador-virtual" }
    ]
  },
  {
    title: "Ayuda",
    links: [
      { label: "Preguntas frecuentes", href: "/faq" },
      { label: "Contacto", href: "/contacto" },
      { label: "Mi cuenta", href: "/cuenta" },
      { label: "Favoritos", href: "/favoritos" }
    ]
  }
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <footer className="relative z-10 mt-24 border-t border-ink-600 bg-ink-900/80">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-bone-dim">
            Indumentaria nacida del claro maldito. Cada prenda guarda una astilla del Árbol de Sandías.
            Vístete de bosque. Camina entre la niebla.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (email) setDone(true);
            }}
            className="mt-6 flex max-w-sm gap-2"
          >
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Tu correo para el grimorio"
              className="input-dark"
            />
            <button className="btn-primary px-4" aria-label="Suscribirse">
              <Send className="h-4 w-4" />
            </button>
          </form>
          {done && <p className="mt-2 text-sm text-forest-glow">Bienvenido al bosque. Revisa tu correo.</p>}
        </div>

        {cols.map((col) => (
          <div key={col.title}>
            <h4 className="label-rune mb-4">{col.title}</h4>
            <ul className="space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-bone-dim transition hover:text-forest-glow">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-ink-600">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-ash">© {new Date().getFullYear()} VANTHEL · El Árbol de Sandías. Todos los derechos reservados.</p>
          <div className="flex items-center gap-4">
            <Social href="https://instagram.com" label="Instagram"><Instagram className="h-4 w-4" /></Social>
            <Social href="https://facebook.com" label="Facebook"><Facebook className="h-4 w-4" /></Social>
            <Social href="https://youtube.com" label="YouTube"><Youtube className="h-4 w-4" /></Social>
          </div>
        </div>
      </div>
    </footer>
  );
}

function Social({ href, label, children }: { href: string; label: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="flex h-9 w-9 items-center justify-center rounded-full border border-ink-600 text-bone-dim transition hover:border-forest-glow/60 hover:text-forest-glow"
    >
      {children}
    </a>
  );
}
