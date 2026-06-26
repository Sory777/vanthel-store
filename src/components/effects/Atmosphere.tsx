"use client";

import { useMemo } from "react";

/**
 * Capa de atmósfera global: niebla a la deriva, viñeta, grano y hojas cayendo.
 * Todo es decorativo (pointer-events-none) y liviano (CSS puro) para no afectar el rendimiento.
 */
export function Atmosphere() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 14 }).map((_, i) => ({
        id: i,
        left: `${(i * 7.3) % 100}%`,
        delay: `${(i * 1.7) % 14}s`,
        duration: `${12 + (i % 6) * 2}s`,
        size: 6 + (i % 4) * 3,
        opacity: 0.15 + (i % 5) * 0.06
      })),
    []
  );

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Niebla en capas */}
      <div className="absolute inset-x-0 bottom-0 h-[60vh] animate-fog bg-gradient-to-t from-forest-deep/30 via-forest/10 to-transparent blur-2xl" />
      <div
        className="absolute inset-x-0 top-1/3 h-[40vh] animate-fog blur-3xl"
        style={{ animationDelay: "-8s", background: "radial-gradient(60% 100% at 30% 50%, rgba(31,61,43,0.18), transparent 70%)" }}
      />
      {/* Viñeta */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_120%_at_50%_30%,transparent_55%,rgba(7,8,9,0.85)_100%)]" />

      {/* Hojas / cenizas cayendo */}
      {leaves.map((l) => (
        <span
          key={l.id}
          className="absolute top-0 animate-leaf rounded-full bg-forest-glow/60"
          style={{
            left: l.left,
            width: l.size,
            height: l.size,
            opacity: l.opacity,
            animationDelay: l.delay,
            animationDuration: l.duration,
            filter: "blur(0.5px)"
          }}
        />
      ))}

      {/* Grano sutil */}
      <div
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' /%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")"
        }}
      />
    </div>
  );
}
