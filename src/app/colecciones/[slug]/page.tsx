import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { collections, getCollection, products } from "@/lib/products";
import { ProductCard } from "@/components/product/ProductCard";

export function generateStaticParams() {
  return collections.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCollection(params.slug);
  return c ? { title: c.name, description: c.tagline } : { title: "Colección no encontrada" };
}

export default function CollectionPage({ params }: { params: { slug: string } }) {
  const collection = getCollection(params.slug);
  if (!collection) notFound();

  const items = products.filter((p) => p.collection === collection.slug);

  return (
    <>
      <section className="relative flex min-h-[50vh] items-center overflow-hidden">
        <Image src={collection.image} alt={collection.name} fill priority className="object-cover" />
        <div className="absolute inset-0 bg-ink-900/70" />
        <div className="container-x relative z-10">
          <p className="label-rune mb-3">Colección</p>
          <h1 className="font-display text-4xl text-bone text-glow sm:text-6xl">{collection.name}</h1>
          <p className="mt-4 max-w-xl text-lg text-bone-dim">{collection.tagline}</p>
        </div>
      </section>

      <section className="container-x py-16">
        {items.length === 0 ? (
          <p className="text-center text-ash">Pronto revelaremos las prendas de esta colección.</p>
        ) : (
          <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
            {items.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        )}
      </section>
    </>
  );
}
