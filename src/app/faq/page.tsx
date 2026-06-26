"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cx } from "@/lib/utils";

const faqs = [
  { q: "¿Cuánto tarda el envío?", a: "Los envíos estándar tardan de 3 a 5 días hábiles. El envío express llega en 1-2 días. El envío es gratis en pedidos superiores a $1,499 MXN." },
  { q: "¿Cómo funciona el Probador Virtual con IA?", a: "Subes una selfie o usas tu cámara, eliges una prenda y nuestra IA genera una imagen realista de cómo se vería sobre ti, respetando tu postura, complexión e iluminación." },
  { q: "¿Puedo cambiar o devolver una prenda?", a: "Sí. Tienes 30 días desde la recepción para solicitar cambios o devoluciones, siempre que la prenda conserve sus etiquetas y no haya sido usada." },
  { q: "¿Qué métodos de pago aceptan?", a: "Aceptamos tarjetas de crédito y débito, así como pagos digitales. Todas las transacciones están cifradas con SSL." },
  { q: "¿Las tallas son estándar?", a: "Nuestras prendas siguen un tallaje regular. Cada producto incluye una tabla de tallas en cm para que elijas con seguridad." },
  { q: "¿De qué materiales están hechas las prendas?", a: "Usamos algodón orgánico, algodón pima y felpa premium reciclada. Cada ficha de producto detalla el material exacto." },
  { q: "¿Tienen tienda física?", a: "Por ahora operamos en línea, pero ofrecemos la opción de recoger tu pedido en puntos seleccionados ('Recoge en el claro')." }
];

export default function FaqPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="container-x max-w-3xl py-12">
      <div className="mb-10 text-center">
        <p className="label-rune mb-3">Ecos del bosque</p>
        <h1 className="font-display text-4xl text-bone sm:text-6xl">Preguntas frecuentes</h1>
      </div>

      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="card-dark overflow-hidden">
            <button onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-4 p-5 text-left">
              <span className="font-display text-bone">{f.q}</span>
              <ChevronDown className={cx("h-5 w-5 shrink-0 text-forest-glow transition", open === i && "rotate-180")} />
            </button>
            <div className={cx("grid transition-all duration-300", open === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-bone-dim">{f.a}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
