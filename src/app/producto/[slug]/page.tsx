import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProduct, getRelated, products } from "@/lib/products";
import { ProductDetail } from "@/components/product/ProductDetail";
import { ProductCard } from "@/components/product/ProductCard";
import { Reveal } from "@/components/ui/Reveal";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getProduct(params.slug);
  if (!p) return { title: "Producto no encontrado" };
  return {
    title: p.name,
    description: p.shortDescription,
    openGraph: { title: p.name, description: p.shortDescription, images: [p.images[0]] }
  };
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = getProduct(params.slug);
  if (!product) notFound();

  const related = getRelated(product);

  return (
    <>
      <ProductDetail product={product} />

      {related.length > 0 && (
        <section className="container-x py-16">
          <Reveal>
            <h2 className="mb-10 font-display text-3xl text-bone">También del mismo claro</h2>
          </Reveal>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.id} product={p} index={i} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}
