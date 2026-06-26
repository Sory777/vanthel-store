import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Leaf, ShieldCheck, Sparkles, Truck } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { Reveal } from "@/components/ui/Reveal";
import { Stars } from "@/components/ui/Stars";
import { ProductCard } from "@/components/product/ProductCard";
import { collections, products } from "@/lib/products";

const benefits = [
  { icon: Truck, title: "Envío desde el claro", text: "Entregas a todo México. Gratis desde $1,499." },
  { icon: ShieldCheck, title: "Pago protegido", text: "Transacciones cifradas y compra segura." },
  { icon: Leaf, title: "Materiales nobles", text: "Algodón orgánico y felpa premium." },
  { icon: Sparkles, title: "Probador con IA", text: "Mírate con la prenda antes de comprar." }
];

const testimonials = [
  { name: "Iván R.", rating: 5, text: "La sudadera Bruma Eterna es de otro nivel. Se siente como armadura." },
  { name: "Dafne M.", rating: 5, text: "El probador virtual me convenció. Me vi con la playera y la compré al instante." },
  { name: "Leo C.", rating: 4, text: "Calidad premium y la estética oscura es justo lo que buscaba." }
];

export default function HomePage() {
  const featured = products.filter((p) => p.popularity >= 84).slice(0, 4);
  const fresh = products.filter((p) => p.isNew).slice(0, 4);

  return (
    <>
      <Hero />

      {/* Beneficios */}
      <section className="border-y border-ink-600 bg-ink-900/60">
        <div className="container-x grid grid-cols-2 gap-px lg:grid-cols-4">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="flex flex-col gap-3 py-10 pr-6">
                <b.icon className="h-7 w-7 text-forest-glow" />
                <h3 className="font-display text-base text-bone">{b.title}</h3>
                <p className="text-sm text-bone-dim">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Colecciones destacadas */}
      <section className="container-x py-24">
        <Reveal>
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="label-rune mb-3">Cápsulas del universo</p>
              <h2 className="font-display text-4xl text-bone sm:text-5xl">Colecciones</h2>
            </div>
            <Link href="/colecciones" className="link-nav hidden items-center gap-2 sm:flex">
              Ver todas <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {collections.map((c, i) => (
            <Reveal key={c.id} delay={i * 0.1}>
              <Link href={`/colecciones/${c.slug}`} className="group relative block overflow-hidden rounded-md border border-ink-600">
                <div className="relative aspect-[3/4]">
                  <Image src={c.image} alt={c.name} fill sizes="(max-width:768px) 100vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900 via-ink-900/30 to-transparent" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="font-display text-2xl text-bone text-glow">{c.name}</h3>
                  <p className="mt-1 text-sm text-bone-dim">{c.tagline}</p>
                  <span className="mt-4 inline-flex items-center gap-2 text-sm text-forest-glow opacity-0 transition group-hover:opacity-100">
                    Explorar <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Banner cinematográfico intermedio */}
      <section className="relative overflow-hidden">
        <div className="relative flex min-h-[60vh] items-center">
          <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vanthel-mid/1920/1000?grayscale&blur=2')] bg-cover bg-center bg-fixed" />
          <div className="absolute inset-0 bg-ink-900/75" />
          <div className="absolute left-1/2 top-1/2 h-[40vh] w-[40vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blood/20 blur-[120px]" />
          <div className="container-x relative z-10 text-center">
            <Reveal>
              <p className="label-rune mb-4 text-bloodglow">Edición limitada</p>
              <h2 className="mx-auto max-w-3xl font-display text-4xl leading-tight text-bone sm:text-6xl">
                Lo que el árbol enterró, <span className="text-bloodglow">nosotros lo vestimos.</span>
              </h2>
              <Link href="/colecciones/raices-malditas" className="btn-blood mt-8">
                Descubrir Raíces Malditas
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Productos destacados */}
      <section className="container-x py-24">
        <Reveal>
          <div className="mb-12">
            <p className="label-rune mb-3">Los más buscados</p>
            <h2 className="font-display text-4xl text-bone sm:text-5xl">Productos destacados</h2>
          </div>
        </Reveal>
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {featured.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </section>

      {/* Nuevos lanzamientos */}
      {fresh.length > 0 && (
        <section className="border-t border-ink-600 bg-ink-900/50">
          <div className="container-x py-24">
            <Reveal>
              <div className="mb-12 flex items-end justify-between">
                <div>
                  <p className="label-rune mb-3">Recién salidos del claro</p>
                  <h2 className="font-display text-4xl text-bone sm:text-5xl">Nuevos lanzamientos</h2>
                </div>
                <Link href="/tienda?nuevos=1" className="link-nav hidden items-center gap-2 sm:flex">
                  Ver todos <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
            <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
              {fresh.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Opiniones */}
      <section className="container-x py-24">
        <Reveal>
          <div className="mb-12 text-center">
            <p className="label-rune mb-3">Voces del bosque</p>
            <h2 className="font-display text-4xl text-bone sm:text-5xl">Lo que dicen quienes ya entraron</h2>
          </div>
        </Reveal>
        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <figure className="card-dark h-full p-7">
                <Stars value={t.rating} />
                <blockquote className="mt-4 text-bone-dim">“{t.text}”</blockquote>
                <figcaption className="mt-5 font-display text-sm text-bone">— {t.name}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA Probador Virtual */}
      <section className="container-x pb-24">
        <Reveal>
          <div className="relative overflow-hidden rounded-lg border border-forest/40 bg-gradient-to-br from-forest-deep/60 to-ink-900 p-10 text-center sm:p-16">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-forest-glow/20 blur-[100px]" />
            <Sparkles className="mx-auto h-10 w-10 text-forest-glow" />
            <h2 className="mx-auto mt-5 max-w-2xl font-display text-3xl text-bone sm:text-4xl">
              Pruébate el bosque antes de comprarlo
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-bone-dim">
              Sube tu foto y deja que la IA te muestre cómo cae cada prenda sobre ti. Realista, instantáneo, tuyo.
            </p>
            <Link href="/probador-virtual" className="btn-primary mt-8">
              Abrir Probador Virtual
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
