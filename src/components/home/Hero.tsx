"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "35%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);

  return (
    <section ref={ref} className="relative -mt-20 flex min-h-[100svh] items-center overflow-hidden">
      {/* Fondo con parallax */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/vanthel-hero/1920/1200?grayscale&blur=2')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/60 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink-900/90 via-transparent to-ink-900/40" />
      </motion.div>

      {/* Resplandor verde tenue tras el árbol */}
      <div className="pointer-events-none absolute left-1/2 top-1/3 z-0 h-[60vh] w-[60vh] -translate-x-1/2 rounded-full bg-forest/20 blur-[120px]" />

      <motion.div style={{ opacity }} className="container-x relative z-10">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="label-rune mb-5 flex items-center gap-2"
        >
          <Sparkles className="h-4 w-4" /> El Árbol de Sandías despierta
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15 }}
          className="max-w-4xl font-display text-5xl font-semibold leading-[0.95] text-bone sm:text-7xl lg:text-8xl"
        >
          VANTHEL
          <span className="mt-3 block text-glow text-forest-glow">Vístete del bosque maldito</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="mt-7 max-w-xl text-lg leading-relaxed text-bone-dim"
        >
          Indumentaria de fantasía oscura tejida con la corteza, la savia y las runas del claro.
          Cada prenda es un fragmento del universo VANTHEL.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-10 flex flex-wrap gap-4"
        >
          <Link href="/tienda" className="btn-primary group">
            Entrar a la tienda
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </Link>
          <Link href="/probador-virtual" className="btn-ghost">
            <Sparkles className="h-4 w-4" /> Probador Virtual con IA
          </Link>
        </motion.div>
      </motion.div>

      {/* Indicador de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
      >
        <div className="flex h-10 w-6 items-start justify-center rounded-full border border-bone-dim/40 p-1.5">
          <motion.span
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="h-2 w-1 rounded-full bg-forest-glow"
          />
        </div>
      </motion.div>
    </section>
  );
}
