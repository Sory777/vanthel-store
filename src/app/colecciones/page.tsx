import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { collections } from "@/lib/products";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Colecciones",
  description: "Cápsulas del universo VANTHEL: Raíces Malditas, Niebla del Claro y Guardianes de Runa."
};

export default function CollectionsPage() {
  return (
    <div className="container-x py-12">
      <div className="mb-12 text-center">
        <p className="label-rune mb-3">Cápsulas del universo</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Colecciones</h1>
      </div>

      <div className="space-y-8">
        {collections.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.05}>
            <Link href={`/colecciones/${c.slug}`} className="group relative block overflow-hidden rounded-lg border border-ink-600">
              <div className="relative aspect-[21/9]">
                <Image src={c.image} alt={c.name} fill sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-r from-ink-900 via-ink-900/50 to-transparent" />
              </div>
              <div className="absolute inset-0 flex flex-col justify-center p-8 sm:p-14">
                <h2 className="font-display text-3xl text-bone text-glow sm:text-5xl">{c.name}</h2>
                <p className="mt-3 max-w-md text-bone-dim">{c.tagline}</p>
                <span className="mt-6 inline-flex items-center gap-2 text-sm text-forest-glow">
                  Explorar colección <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
