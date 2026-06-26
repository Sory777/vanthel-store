import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Historia de VANTHEL",
  description: "El origen del Árbol de Sandías y el claro maldito que dio nacimiento al universo VANTHEL."
};

const chapters = [
  {
    n: "I",
    title: "El claro sin nombre",
    text: "Antes de VANTHEL solo había niebla. Un claro en lo profundo del bosque donde la luz no se atrevía a entrar y los árboles giraban la mirada.",
    img: "https://picsum.photos/seed/vanthel-story1/1400/900?grayscale&blur=2"
  },
  {
    n: "II",
    title: "La semilla roja",
    text: "Una sandía cayó del cielo —o eso cuentan— y echó raíces donde nada crecía. De ella brotó un árbol cuya savia era roja como una herida abierta.",
    img: "https://picsum.photos/seed/vanthel-story2/1400/900?grayscale&blur=2"
  },
  {
    n: "III",
    title: "El árbol que despertó",
    text: "El Árbol de Sandías abrió los ojos ocultos entre su corteza. Quien se acercaba escuchaba su nombre susurrado. Quien lo vestía, dejaba de proyectar sombra.",
    img: "https://picsum.photos/seed/vanthel-story3/1400/900?grayscale&blur=2"
  },
  {
    n: "IV",
    title: "Nace VANTHEL",
    text: "Recogimos su corteza, su savia y sus runas para tejerlas en prendas. Cada pieza guarda una astilla del claro. Esto no es ropa: es un fragmento del bosque maldito.",
    img: "https://picsum.photos/seed/vanthel-story4/1400/900?grayscale&blur=2"
  }
];

export default function StoryPage() {
  return (
    <div>
      {/* Intro cinematográfica */}
      <section className="relative flex min-h-[80vh] items-center justify-center overflow-hidden text-center">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vanthel-storyhero/1920/1200?grayscale&blur=2')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-ink-900/80" />
        <div className="absolute left-1/2 top-1/2 h-[50vh] w-[50vh] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blood/20 blur-[140px]" />
        <Reveal className="container-x relative z-10">
          <p className="label-rune mb-5 text-bloodglow">El origen</p>
          <h1 className="mx-auto max-w-4xl font-display text-4xl leading-tight text-bone text-glow sm:text-7xl">
            La historia de VANTHEL
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-lg text-bone-dim">
            El Árbol de Sandías no es un mito. Es el corazón del claro, y nosotros somos sus guardianes.
          </p>
        </Reveal>
      </section>

      {/* Capítulos alternados */}
      <div className="space-y-0">
        {chapters.map((c, i) => (
          <section key={c.n} className={i % 2 === 0 ? "bg-ink-900/40" : ""}>
            <div className="container-x grid items-center gap-10 py-20 lg:grid-cols-2">
              <Reveal className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-ink-600">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={c.title} className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-900/60 to-transparent" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <span className="font-display text-7xl text-forest/40">{c.n}</span>
                <h2 className="mt-2 font-display text-3xl text-bone sm:text-4xl">{c.title}</h2>
                <p className="mt-5 text-lg leading-relaxed text-bone-dim">{c.text}</p>
              </Reveal>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
