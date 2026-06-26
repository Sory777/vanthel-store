import type { Metadata } from "next";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Galería",
  description: "Fotografías, campañas y momentos del universo VANTHEL desde el claro maldito."
};

const filters = ["Todo", "Campañas", "Eventos", "Detrás de cámaras"];

const gallery = Array.from({ length: 12 }).map((_, i) => ({
  id: i,
  src: `https://picsum.photos/seed/vanthel-gal${i}/${i % 3 === 0 ? "800/1000" : "800/700"}?grayscale&blur=1`,
  tall: i % 3 === 0,
  tag: ["Campañas", "Eventos", "Detrás de cámaras"][i % 3]
}));

export default function GalleryPage() {
  return (
    <div className="container-x py-12">
      <div className="mb-10 text-center">
        <p className="label-rune mb-3">El claro en imágenes</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Galería</h1>
      </div>

      <div className="mb-10 flex flex-wrap justify-center gap-3">
        {filters.map((f, i) => (
          <span key={f} className={`rounded-full border px-4 py-1.5 text-sm ${i === 0 ? "border-forest-glow text-forest-glow" : "border-ink-600 text-bone-dim"}`}>
            {f}
          </span>
        ))}
      </div>

      <div className="columns-2 gap-4 sm:columns-3 lg:columns-4">
        {gallery.map((g, i) => (
          <Reveal key={g.id} delay={(i % 4) * 0.05} className="mb-4 break-inside-avoid">
            <div className="group relative overflow-hidden rounded-md border border-ink-600">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={g.src} alt="VANTHEL" className="w-full object-cover transition duration-700 group-hover:scale-105" loading="lazy" />
              <div className="absolute inset-0 flex items-end bg-gradient-to-t from-ink-900/80 to-transparent opacity-0 transition group-hover:opacity-100">
                <span className="p-4 text-xs uppercase tracking-wide text-forest-glow">{g.tag}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
