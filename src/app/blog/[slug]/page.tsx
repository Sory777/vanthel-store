import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";
import { blogPosts, getPost } from "@/lib/products";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  return p ? { title: p.title, description: p.excerpt } : { title: "Entrada no encontrada" };
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug);
  if (!post) notFound();

  return (
    <article className="container-x max-w-3xl py-12">
      <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-ash hover:text-bone">
        <ArrowLeft className="h-4 w-4" /> Volver al blog
      </Link>

      <span className="label-rune">{post.tag} · {post.date} · {post.author}</span>
      <h1 className="mt-3 font-display text-3xl text-bone text-glow sm:text-5xl">{post.title}</h1>

      <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg border border-ink-600">
        <Image src={post.cover} alt={post.title} fill priority sizes="(max-width:768px) 100vw, 768px" className="object-cover" />
      </div>

      <div className="mt-8 space-y-5 text-lg leading-relaxed text-bone-dim">
        <p className="text-xl text-bone">{post.excerpt}</p>
        <p>{post.body}</p>
        <p>
          En VANTHEL, cada lanzamiento es un ritual. Seguimos tejiendo el universo del Árbol de Sandías
          una prenda a la vez, y tú formas parte de esta historia desde el momento en que cruzas el claro.
        </p>
      </div>
    </article>
  );
}
