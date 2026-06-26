"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { cx } from "@/lib/utils";

/**
 * Logo de VANTHEL. Si existe un logo subido desde el panel admin
 * (guardado en localStorage como dataURL bajo "vanthel-logo"), se usa esa imagen
 * y el layout se adapta automáticamente. Si no, se muestra el lockup tipográfico + árbol/runa.
 */
export function Logo({ compact = false }: { compact?: boolean }) {
  const [custom, setCustom] = useState<string | null>(null);

  useEffect(() => {
    const read = () => setCustom(localStorage.getItem("vanthel-logo"));
    read();
    window.addEventListener("storage", read);
    window.addEventListener("vanthel-logo-updated", read as EventListener);
    return () => {
      window.removeEventListener("storage", read);
      window.removeEventListener("vanthel-logo-updated", read as EventListener);
    };
  }, []);

  return (
    <Link href="/" className="group flex items-center gap-3" aria-label="VANTHEL inicio">
      {custom ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={custom} alt="VANTHEL" className={cx("w-auto object-contain", compact ? "h-8" : "h-10")} />
      ) : (
        <>
          <RuneTree className={cx("text-forest-glow transition group-hover:drop-shadow-[0_0_10px_rgba(63,174,107,0.6)]", compact ? "h-7 w-7" : "h-9 w-9")} />
          <span className="flex flex-col leading-none">
            <span className={cx("font-display font-semibold tracking-[0.3em] text-bone", compact ? "text-base" : "text-lg")}>
              VANTHEL
            </span>
            {!compact && (
              <span className="mt-1 text-[0.55rem] uppercase tracking-[0.42em] text-forest-glow/70">
                El Árbol de Sandías
              </span>
            )}
          </span>
        </>
      )}
    </Link>
  );
}

function RuneTree({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} xmlns="http://www.w3.org/2000/svg">
      <path d="M24 4v40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M24 14l-9-7M24 14l9-7M24 24l-12-8M24 24l12-8M24 34l-8-6M24 34l8-6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="24" cy="9" r="3.4" fill="#5c1212" stroke="currentColor" strokeWidth="1.2" />
      <path d="M14 44h20" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
