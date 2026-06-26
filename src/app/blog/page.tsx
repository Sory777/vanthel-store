import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { blogPosts } from "@/lib/products";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Blog",
  description: "Noticias, historias y lanzamientos del universo VANTHEL."
};

export default function BlogPage() {
  const [feature, ...rest] = blogPosts;

  return (
    <div className="container-x py-12">
      <div className="mb-10 text-center">
        <p className="label-rune mb-3">Crónicas del claro</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Blog</h1>
      </div>

      {/* Destacado */}
      <Reveal>
        <Link href={`/blog/${feature.slug}`} className="group relative mb-10 block overflow-hidden rounded-lg border border-ink-600">
          <div className="relative aspect-[21/9]">
            <Image src={feature.cover} alt={feature.title} fill priority sizes="100vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/40 to-transparent" />
          </div>
          <div className="absolute inset-x-0 bottom-0 p-8">
            <span className="label-rune">{feature.tag} · {feature.date}</span>
            <h2 className="mt-2 max-w-2xl font-display text-2xl text-bone text-glow sm:text-4xl">{feature.title}</h2>
            <p className="mt-2 max-w-xl text-bone-dim">{feature.excerpt}</p>
          </div>
        </Link>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {rest.map((p, i) => (
          <Reveal key={p.id} delay={i * 0.08}>
            <Link href={`/blog/${p.slug}`} className="group block overflow-hidden rounded-md border border-ink-600 card-dark">
              <div className="relative aspect-[16/10]">
                <Image src={p.cover} alt={p.title} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-5">
                <span className="label-rune">{p.tag} · {p.date}</span>
                <h3 className="mt-2 font-display text-lg text-bone group-hover:text-forest-glow">{p.title}</h3>
                <p className="mt-2 text-sm text-bone-dim">{p.excerpt}</p>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
